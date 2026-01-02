const express = require("express");
const { getDb } = require("../db/db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

function calcTotal(items, productsById) {
  let total = 0;
  for (const it of items) {
    const p = productsById.get(it.productId);
    if (!p) continue;
    const qty = Math.max(1, parseInt(it.qty, 10) || 1);
    total += p.price_cents * qty;
  }
  return total;
}

// POST /api/orders  (wymaga logowania)
router.post("/", requireAuth, async (req, res) => {
  const { items, shipping } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: "Empty cart" });

  const {
    fullName, phone, address1, address2, city, postalCode, notes
  } = shipping || {};

  if (!fullName || !phone || !address1 || !city || !postalCode) {
    return res.status(400).json({ error: "Missing shipping fields" });
  }

  const db = await getDb();

  // Pobierz produkty pod koszyk (żeby nie ufać cenom z frontu)
  const ids = [...new Set(items.map(i => i.productId))].map(x => parseInt(x, 10)).filter(Boolean);
  if (ids.length === 0) return res.status(400).json({ error: "Invalid items" });

  const placeholders = ids.map(() => "?").join(",");
  const products = await db.all(
    `SELECT id, name, price_cents FROM products WHERE is_active = 1 AND id IN (${placeholders})`,
    ids
  );
  const map = new Map(products.map(p => [p.id, p]));

  const total_cents = calcTotal(items, map);
  if (total_cents <= 0) return res.status(400).json({ error: "Invalid total" });

  await db.run("BEGIN");
  try {
    const orderRes = await db.run(
      `
      INSERT INTO orders (
        user_id, total_cents, full_name, phone, address_line1, address_line2,
        city, postal_code, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      req.session.user.id,
      total_cents,
      fullName,
      phone,
      address1,
      address2 || null,
      city,
      postalCode,
      notes || null
    );

    const orderId = orderRes.lastID;

    for (const it of items) {
      const productId = parseInt(it.productId, 10);
      const p = map.get(productId);
      if (!p) continue;
      const qty = Math.max(1, parseInt(it.qty, 10) || 1);

      await db.run(
        `
        INSERT INTO order_items (order_id, product_id, product_name, unit_price_cents, qty)
        VALUES (?, ?, ?, ?, ?)
        `,
        orderId, p.id, p.name, p.price_cents, qty
      );
    }

    await db.run("COMMIT");
    res.json({ ok: true, orderId });
  } catch (e) {
    await db.run("ROLLBACK");
    throw e;
  }
});

// GET /api/orders/my  (lista zamówień zalogowanego usera)
router.get("/my", requireAuth, async (req, res) => {
  const db = await getDb();
  const orders = await db.all(
    `
    SELECT id, status, total_cents, created_at
    FROM orders
    WHERE user_id = ?
    ORDER BY created_at DESC
    `,
    req.session.user.id
  );
  res.json({ orders });
});

// GET /api/orders/:id (szczegóły zamówienia)
router.get("/:id", requireAuth, async (req, res) => {
  const db = await getDb();
  const id = parseInt(req.params.id, 10);

  const order = await db.get(
    `
    SELECT * FROM orders WHERE id = ? AND user_id = ?
    `,
    id,
    req.session.user.id
  );
  if (!order) return res.status(404).json({ error: "Not found" });

  const items = await db.all(
    `
    SELECT product_id, product_name, unit_price_cents, qty
    FROM order_items
    WHERE order_id = ?
    `,
    id
  );

  res.json({ order, items });
});

module.exports = router;
