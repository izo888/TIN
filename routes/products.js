const express = require("express");
const { getDb } = require("../db/db");

const router = express.Router();

// GET /api/products?category=slug&q=phrase
router.get("/", async (req, res) => {
  const { category, q } = req.query;
  const db = await getDb();

  let where = "WHERE p.is_active = 1";
  const params = [];

  if (category) {
    where += " AND c.slug = ?";
    params.push(category);
  }
  if (q) {
    where += " AND (p.name LIKE ? OR p.description LIKE ?)";
    params.push(`%${q}%`, `%${q}%`);
  }

  const rows = await db.all(
    `
    SELECT p.id, p.slug, p.name, p.description, p.price_cents, p.image_url,
           c.slug AS category_slug, c.name AS category_name
    FROM products p
    LEFT JOIN categories c ON c.id = p.category_id
    ${where}
    ORDER BY p.created_at DESC
    `,
    params
  );

  res.json({ products: rows });
});
router.get("/meta/categories", async (_req, res) => {
  const db = await getDb();
  const categories = await db.all("SELECT id, slug, name FROM categories ORDER BY name ASC");
  res.json({ categories });
});
router.get("/meta/bestsellers", async (_req, res) => {
  const db = await getDb();
  const rows = await db.all(`
    SELECT p.id, p.slug, p.name, p.description, p.price_cents, p.image_url,
           c.slug AS category_slug, c.name AS category_name
    FROM products p
    LEFT JOIN categories c ON c.id = p.category_id
    WHERE p.is_active = 1 AND c.slug = 'bestsellery'
    ORDER BY p.created_at DESC
    LIMIT 8
  `);
  res.json({ products: rows });
});



// GET /api/products/:idOrSlug
router.get("/:idOrSlug", async (req, res) => {
  const idOrSlug = req.params.idOrSlug;
  const db = await getDb();

  const product = await db.get(
    `
    SELECT p.id, p.slug, p.name, p.description, p.price_cents, p.image_url,
           c.slug AS category_slug, c.name AS category_name
    FROM products p
    LEFT JOIN categories c ON c.id = p.category_id
    WHERE p.is_active = 1 AND (p.id = ? OR p.slug = ?)
    `,
    idOrSlug,
    idOrSlug
  );

  if (!product) return res.status(404).json({ error: "Not found" });
  res.json({ product });
});


module.exports = router;
