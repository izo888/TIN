const express = require("express");
const { getDb } = require("../db/db");

const router = express.Router();

// POST /api/contact
router.post("/", async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) return res.status(400).json({ error: "Missing fields" });

  const db = await getDb();
  await db.run(
    "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)",
    name, email, message
  );

  res.json({ ok: true });
});

module.exports = router;
