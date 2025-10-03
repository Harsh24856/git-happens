// back/routes/post_delivery.js
const express = require("express");
const db = require("../db");

const router = express.Router();

const createTableSql = `
CREATE TABLE IF NOT EXISTS post_delivery (
  id SERIAL PRIMARY KEY,
  mother_name VARCHAR(255),
  delivery_date DATE NOT NULL,
  complications TEXT,
  child_weight_kg NUMERIC(6,3) NOT NULL CHECK (child_weight_kg > 0),
  child_diseases TEXT,
  notes TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  external_id TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

(async function ensureTable() {
  try {
    await db.query(createTableSql);
    console.log("Ensured post_delivery table exists");
  } catch (err) {
    console.error("Error ensuring post_delivery table:", err);
  }
})();

function normalizeString(v) {
  if (v === undefined || v === null) return null;
  const s = String(v).trim();
  return s === "" ? null : s;
}
function parseFloatOrNull(v) {
  const f = parseFloat(v);
  return Number.isNaN(f) ? null : f;
}
function parseDateOrNull(v) {
  if (!v) return null;
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}
function normalizeListToString(v) {
  if (v === undefined || v === null) return null;
  if (Array.isArray(v)) {
    if (v.length === 0) return null;
    return v.join(",");
  }
  const s = String(v).trim();
  return s === "" ? null : s;
}

// POST /post-delivery
router.post("/", async (req, res) => {
  try {
    const body = req.body || {};

    const mother_name = normalizeString(body.mother_name);
    const delivery_date = parseDateOrNull(body.delivery_date);
    const complications = normalizeString(body.complications);
    const child_weight_kg = parseFloatOrNull(body.child_weight_kg ?? body.child_weight);
    const child_diseases = normalizeListToString(body.child_diseases);
    const notes = normalizeString(body.notes);
    const submitted_at = body.submitted_at ? new Date(body.submitted_at) : new Date();
    const external_id = normalizeString(body.external_id);

    if (!delivery_date) {
      return res.status(400).json({ error: "delivery_date is required" });
    }
    if (child_weight_kg === null || Number(child_weight_kg) <= 0) {
      return res.status(400).json({ error: "child_weight_kg must be positive" });
    }

    const insertSql = `
      INSERT INTO post_delivery
        (mother_name, delivery_date, complications, child_weight_kg, child_diseases, notes, submitted_at, external_id)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING *;
    `;

    const values = [
      mother_name,
      delivery_date,
      complications,
      child_weight_kg,
      child_diseases,
      notes,
      submitted_at,
      external_id,
    ];

    const { rows } = await db.query(insertSql, values);
    return res.status(201).json({ ok: true, record: rows[0] });
  } catch (err) {
    console.error("post_delivery POST error:", err);
    return res.status(500).json({ error: "Server error", detail: err.message });
  }
});

// GET /post-delivery/:id
router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

    const { rows } = await db.query("SELECT * FROM post_delivery WHERE id = $1", [id]);
    if (!rows.length) return res.status(404).json({ error: "Not found" });

    return res.json({ ok: true, record: rows[0] });
  } catch (err) {
    console.error("post_delivery GET error:", err);
    return res.status(500).json({ error: "Server error", detail: err.message });
  }
});

module.exports = router;