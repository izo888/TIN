const express = require("express");
const bcrypt = require("bcrypt");
const { getDb } = require("../db/db");

const router = express.Router();

// POST /api/auth/register
router.post("/register", async (req, res) => {
  const { email, password, name } = req.body || {};
  if (!email || !password || !name) {
    return res.status(400).json({ error: "Missing email/password/name" });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 chars" });
  }

  const db = await getDb();
  const existing = await db.get("SELECT id FROM users WHERE email = ?", email);
  if (existing) return res.status(409).json({ error: "Email already exists" });

  const password_hash = await bcrypt.hash(password, 10);
  const result = await db.run(
    "INSERT INTO users (email, name, password_hash) VALUES (?, ?, ?)",
    email,
    name,
    password_hash
  );

  // auto-login po rejestracji
  req.session.user = { id: result.lastID, email, name };
  res.json({ user: req.session.user });
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "Missing email/password" });

  const db = await getDb();
  const user = await db.get("SELECT id, email, name, password_hash FROM users WHERE email = ?", email);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  req.session.user = { id: user.id, email: user.email, name: user.name };
  res.json({ user: req.session.user });
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// GET /api/auth/me
router.get("/me", (req, res) => {
  res.json({ user: req.session.user || null });
});

module.exports = router;
