// routes/careers.js
const express = require("express");
const router = express.Router();
const pool = require("../db/mysql");
const path = require("path");
const multer = require("multer");
const fs = require("fs");

// Memory storage for images (BLOB)
const uploadImage = multer({ storage: multer.memoryStorage() });

// Middleware
function authorizeEmployer(req, res, next) {
  const user = req.session.user;
  if (!user || user.role !== "employer") return res.status(401).json({ error: "Not logged in as employer" });
  next();
}

function authorizeAdmin(req, res, next) {
  const user = req.session.user;
  if (!user || user.role !== "admin") return res.status(401).json({ error: "Not logged in as admin" });
  next();
}

// ---------------------------
// Employer: Get careers
// ---------------------------
router.get("/", authorizeEmployer, async (req, res) => {
  const user = req.session.user;

  // FEED FIX: Use the correct ID that careers were saved under
  const correctId = user.preferredUserId || user.id;

  const [rows] = await pool.execute(
    `SELECT id, title, description, link, userId, datePosted, image 
     FROM careers 
     WHERE userId = ? 
     ORDER BY datePosted DESC`,
    [correctId]
  );

  const careers = rows.map(c => ({
    ...c,
    image: c.image ? `/uploads/careers/${path.basename(c.image)}` : null
  }));

  res.json({ careers });
});


// ---------------------------
// Employer/Admin: Add career
// ---------------------------
// --- Middleware: authorize admin or employer ---

function authorizeAdminOrEmployer(req, res, next) {
  const user = req.session.user;
  if (!user || (user.role !== "admin" && user.role !== "employer")) return res.status(403).json({ error: "Unauthorized access" });
  next();
}

// --- Multer storage for career images ---
const careerStorage = multer.diskStorage({
  destination: "public/uploads/careers",
  filename: (req, file, cb) => {
    cb(null, "career-" + Date.now() + path.extname(file.originalname));
  },
});

const careerUpload = multer({ storage: careerStorage });

// --- Route: add new career ---
router.post(
  "/add",
  authorizeAdminOrEmployer,
  careerUpload.single("image"),
  async (req, res) => {
    const { title, description, link } = req.body;
    const user = req.session.user;

    if (!req.file) return res.status(400).json({ error: "No image uploaded" });

    try {
      const userId = user.isAdmin
        ? "admin"
        : user.preferredUserId || user.userName || user.id; // ensure valid ID
      const imagePath = `/uploads/careers/${req.file.filename}`;

      await pool.execute(
        `INSERT INTO careers (title, description, link, userId, datePosted, image)
         VALUES (?, ?, ?, ?, NOW(), ?)`,
        [title ?? null, description ?? null, link ?? null, userId, imagePath]
      );

      res.json({ success: true });
    } catch (err) {
      console.error("❌ Career insert error:", err);
      res.status(500).json({ error: err.message });
    }
  }
);




// ---------------------------
// Serve career image
// ---------------------------
router.get("/image/:id", async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT image FROM careers WHERE id = ?",
      [req.params.id]
    );

    if (!rows.length || !rows[0].image) return res.status(404).send("No image found");

    const imagePath = path.join(__dirname, "../public", rows[0].image);
    if (!fs.existsSync(imagePath)) return res.status(404).send("File not found");

    res.sendFile(imagePath);
  } catch (err) {
    console.error("❌ Career image fetch error:", err);
    res.status(500).send("Server error");
  }
});

// ---------------------------
// Public: Careers
// ---------------------------
router.get("/public", async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT id, title, description, link, datePosted, image, viewCount
      FROM careers
      WHERE status = 'active'
      ORDER BY datePosted DESC
    `);

    // Ensure the frontend can use the path directly + include viewCount
    const careers = rows.map(c => ({
      id: c.id,
      title: c.title,
      description: c.description,
      link: c.link,
      datePosted: c.datePosted,
      image: c.image ? `/uploads/careers/${path.basename(c.image)}` : null,
      viewCount: c.viewCount ?? 0   // ✅ Persist view count
    }));

    res.json({ careers });
  } catch (err) {
    console.error("❌ Error fetching public careers:", err);
    res.status(500).json({ error: "Server error" });
  }
});




router.post("/:id/incrementView", async (req, res) => {
  const userId = req.session.user?.id || null;
  const { id } = req.params;

  try {
    if (userId) {
      const [rows] = await pool.execute(`SELECT 1 FROM career_views WHERE careerId = ? AND userId = ?`, [id, userId]);
      if (rows.length === 0) {
        await pool.execute(`INSERT INTO career_views (careerId, userId) VALUES (?, ?)`, [id, userId]);
      }
    }
    await pool.execute(`UPDATE careers SET viewCount = viewCount + 1 WHERE id = ?`, [id]);
    const [[career]] = await pool.execute(`SELECT viewCount FROM careers WHERE id = ?`, [id]);
    res.json({ success: true, viewCount: career.viewCount });
  } catch (err) {
    res.status(500).json({ error: "Failed to increment view" });
  }
});





module.exports = router;
