// back/routes/maternal_diff.js
const express = require("express");
const db = require("../db");

const router = express.Router();

const createTableSql = `
CREATE TABLE IF NOT EXISTS maternal_health_diff (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150),
  age INT,
  past_pregnancy_count INT DEFAULT 0,
  blood_group_mother VARCHAR(3),
  blood_group_father VARCHAR(3),
  medical_bg_mother TEXT,   -- comma-separated disease names
  medical_bg_father TEXT,   -- comma-separated disease names
  years_since_last_pregnancy INT CHECK (years_since_last_pregnancy >= 0),
  delivery_type VARCHAR(20),
  haemoglobin NUMERIC(4,1),
  external_id TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

(async function ensureTable() {
  try {
    await db.query(createTableSql);
    // console.log("Ensured maternal_health_diff exists");
  } catch (err) {
    console.error("Error ensuring maternal_health_diff table:", err);
  }
})();

// ---------------- Helpers ----------------
function normalizeString(v) {
  if (v === undefined || v === null) return null;
  return String(v).trim() || null;
}
function parseIntOrNull(v) {
  const n = parseInt(v, 10);
  return Number.isNaN(n) ? null : n;
}
function parseFloatOrNull(v) {
  const f = parseFloat(v);
  return Number.isNaN(f) ? null : f;
}

// ---------------- Routes ----------------

// POST /maternal-health
router.post("/", async (req, res) => {
  try {
    const body = req.body || {};

    const name = normalizeString(body.name);
    const age = parseIntOrNull(body.age);
    const past_pregnancy_count = parseIntOrNull(
      body.past_pregnancy_count ?? body.pastPregnancyCount
    );
    const blood_group_mother = normalizeString(
      body.blood_group_mother ?? body.bloodGroupMother
    );
    const blood_group_father = normalizeString(
      body.blood_group_father ?? body.bloodGroupFather
    );
    const medical_bg_mother = normalizeString(
      body.medical_bg_mother ?? body.medicalBgMother
    );
    const medical_bg_father = normalizeString(
      body.medical_bg_father ?? body.medicalBgFather
    );
    const years_since_last_pregnancy = parseIntOrNull(
      body.years_since_last_pregnancy ?? body.yearsSinceLastPregnancy
    );
    const delivery_type = normalizeString(body.delivery_type ?? body.deliveryType);
    const haemoglobin = parseFloatOrNull(body.haemoglobin);
    const raw_payload = body.raw_payload ?? body.rawPayload ?? body;
    const external_id = normalizeString(body.external_id ?? body.externalId);

    if (!name && !external_id) {
      return res
        .status(400)
        .json({ error: "At least 'name' or 'external_id' is required" });
    }

    const insertSql = `
      INSERT INTO maternal_health_diff
        (name, age, past_pregnancy_count, blood_group_mother, blood_group_father,
         medical_bg_mother, medical_bg_father, years_since_last_pregnancy,
         delivery_type, haemoglobin, external_id)
      VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING id, created_at;
    `;

    const values = [
      name,
      age,
      past_pregnancy_count,
      blood_group_mother,
      blood_group_father,
      medical_bg_mother,
      medical_bg_father,
      years_since_last_pregnancy,
      delivery_type,
      haemoglobin,
      external_id,
    ];

    const { rows } = await db.query(insertSql, values);
    return res
      .status(201)
      .json({ ok: true, id: rows[0].id, created_at: rows[0].created_at });
  } catch (err) {
    console.error("maternal_diff POST error:", err);
    return res
      .status(500)
      .json({ error: "Server error", detail: err.message });
  }
});

// GET /maternal-health/:id
router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

    const { rows } = await db.query(
      "SELECT * FROM maternal_health_diff WHERE id = $1 LIMIT 1",
      [id]
    );
    if (!rows.length) return res.status(404).json({ error: "Not found" });

    // Return record as-is
    return res.json({ ok: true, record: rows[0] });
  } catch (err) {
    console.error("maternal_diff GET error:", err);
    return res
      .status(500)
      .json({ error: "Server error", detail: err.message });
  }
});

module.exports = router;