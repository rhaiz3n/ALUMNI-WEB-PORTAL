const express = require('express');
const multer = require('multer');
const fs = require('fs');
const pool = require('../db/mysql'); // MySQL pool

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// 📦 GET — fetch latest GCash image & enabled state
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, enabled, TO_BASE64(image) AS image FROM gcash ORDER BY id DESC LIMIT 1"
    );

    if (rows.length === 0) {
      return res.json({ enabled: 1, image: null });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error('❌ Error fetching GCash data:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 📤 POST — upload new QR image
// 📤 POST — upload new QR image (replace old one)
router.post('/', upload.single('gcashImage'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const imageData = fs.readFileSync(req.file.path);

    // ✅ Check if there's already a GCash record
    const [rows] = await pool.query("SELECT id FROM gcash ORDER BY id DESC LIMIT 1");

    if (rows.length > 0) {
      // ✅ Update existing record
      await pool.query("UPDATE gcash SET image = ?, enabled = 1 WHERE id = ?", [imageData, rows[0].id]);
      console.log(`🖼️ Updated existing GCash record (ID: ${rows[0].id})`);
    } else {
      // ✅ Create new record if table is empty
      await pool.query("INSERT INTO gcash (image, enabled) VALUES (?, 1)", [imageData]);
      console.log("🖼️ Inserted new GCash record");
    }

    fs.unlinkSync(req.file.path); // ✅ cleanup temp file

    res.json({ success: true, message: 'QR code updated successfully' });
  } catch (err) {
    console.error('❌ Error saving image:', err);
    res.status(500).json({ error: 'Database error' });
  }
});


// 🔄 PUT — toggle enabled state
router.put('/toggle', async (req, res) => {
  try {
    const { enabled } = req.body;

    // ✅ update only the most recent row
    const [rows] = await pool.query("SELECT id FROM gcash ORDER BY id DESC LIMIT 1");
    if (rows.length === 0) {
      await pool.query("INSERT INTO gcash (enabled) VALUES (?)", [enabled ? 1 : 0]);
    } else {
      await pool.query("UPDATE gcash SET enabled = ? WHERE id = ?", [enabled ? 1 : 0, rows[0].id]);
    }

    res.json({ success: true });
  } catch (err) {
    console.error('❌ Error toggling GCash:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

module.exports = router;
