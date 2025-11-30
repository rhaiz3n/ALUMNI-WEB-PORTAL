// routes/applications.js
const express = require("express");
const router = express.Router();
const pool = require("../db/mysql");
const multer = require("multer");
const path = require("path");

// ✅ Storage config (keep original name, force .pdf)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/resumes/");
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname
      .replace(/\s+/g, "_")     
      .replace(/[^a-zA-Z0-9_.-]/g, ""); 
    cb(null, Date.now() + "_" + safeName);
  }
});

// ✅ File filter to allow only PDFs
function fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext !== ".pdf") {
    return cb(new Error("Only PDF files are allowed"), false);
  }
  cb(null, true);
}

const upload = multer({ storage, fileFilter });

// Middleware
function authorizeEmployer(req, res, next) {
  const user = req.session.user;
  if (!user || !user.isEmployer) return res.status(401).json({ error: "Not logged in as employer" });
  next();
}

function authorizeAdmin(req, res, next) {
  const user = req.session.user;
  if (!user || !user.isAdmin) return res.status(401).json({ error: "Not logged in as admin" });
  next();
}

// ---------------------------
// POST /api/applications/add
// ---------------------------
// router.post("/add", upload.single("resume"), async (req, res) => {
//   const conn = await pool.getConnection();
//   try {
//     const { firstName, lastName, phoneNo, email, careerId } = req.body;

//     if (!req.session.user) return res.status(401).json({ error: "Not logged in" });
//     if (!req.file) return res.status(400).json({ error: "Resume (PDF) is required" });

//     await conn.beginTransaction();

//     // ✅ Fetch career info
//     const [careerRows] = await conn.execute(
//       "SELECT title AS careerTitle, userId AS companyName FROM careers WHERE id = ?",
//       [careerId]
//     );

//     if (!careerRows.length) throw new Error("Invalid careerId");

//     const { careerTitle, companyName } = careerRows[0];

//     // ✅ Insert into applications
//     const [result] = await conn.execute(
//       `INSERT INTO applications
//         (userName, firstName, lastName, phoneNo, email, resumePath, careerId, careerTitle, companyName)
//        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         req.session.user.userName,
//         firstName,
//         lastName,
//         phoneNo,
//         email,
//         req.file.filename,  // or path depending on storage
//         parseInt(careerId, 10),
//         careerTitle,
//         companyName
//       ]
//     );

//     const newAppId = result.insertId;

//     // ✅ Copy into archive
//     await conn.execute(
//       `INSERT INTO applicant
//         (originalAppId, userName, careerId, employerId, careerTitle, companyName,
//          firstName, lastName, phoneNo, email, resumePath, dateSubmitted)
//        SELECT 
//          a.id, a.userName, a.careerId, c.userId, c.title, c.link,
//          a.firstName, a.lastName, a.phoneNo, a.email, a.resumePath, a.dateSubmitted
//        FROM applications a
//        JOIN careers c ON a.careerId = c.id
//        WHERE a.id = ?`,
//       [newAppId]
//     );

//     await conn.commit();
//     res.json({ success: true, applicationId: newAppId });
//   } catch (err) {
//     await conn.rollback();
//     console.error("❌ Application insert error:", err);
//     res.status(500).json({ error: err.message });
//   } finally {
//     conn.release();
//   }
// });

// ---------------------------
// POST /api/applications/add
// ---------------------------
router.post("/add", upload.single("resume"), async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const { firstName, lastName, phoneNo, email, careerId } = req.body;

    // ✅ Step 1: Require login
    if (!req.session.user) {
      return res.status(401).json({ error: "Not logged in" });
    }

    // ✅ Step 2: Require file upload
    if (!req.file) {
      return res.status(400).json({ error: "Resume (PDF) is required" });
    }

    if (!careerId) {
      return res.status(400).json({ error: "careerId is required" });
    }

    await conn.beginTransaction();

    // ✅ Step 3: Fetch career info + employer company name
    // NOTE: here we assume "c.link" is the companyName (like in your old version).
    // If you later add a `users`/`employers` table with companyName, 
    // just JOIN it here instead of using c.link.
    const [careerRows] = await conn.execute(
      `SELECT c.title AS careerTitle, c.userId AS employerId, c.link AS companyName
       FROM careers c
       WHERE c.id = ?`,
      [careerId]
    );

    if (!careerRows.length) {
      throw new Error("Invalid careerId");
    }

    const { careerTitle, employerId, companyName } = careerRows[0];

    // ✅ Step 4: Insert into applications
    const [result] = await conn.execute(
      `INSERT INTO applications
        (userName, careerId, careerTitle, companyName, firstName, lastName, phoneNo, email, resumePath)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        req.session.user.userName,
        parseInt(careerId, 10),
        careerTitle,
        companyName || "N/A", // fallback if null
        firstName,
        lastName,
        phoneNo,
        email,
        req.file.filename
      ]
    );

    const newAppId = result.insertId;

    // ✅ Step 5: Copy into archive (mirror data into applicant table)
    await conn.execute(
      `INSERT INTO applicant
        (originalAppId, userName, careerId, employerId, careerTitle, companyName,
         firstName, lastName, phoneNo, email, resumePath, dateSubmitted)
       SELECT 
         a.id, a.userName, a.careerId, c.userId AS employerId, c.title AS careerTitle, c.link AS companyName,
         a.firstName, a.lastName, a.phoneNo, a.email, a.resumePath, a.dateSubmitted
       FROM applications a
       JOIN careers c ON a.careerId = c.id
       WHERE a.id = ?`,
      [newAppId]
    );

    // ✅ Step 6: Commit transaction
    await conn.commit();
    res.json({ success: true, applicationId: newAppId });

  } catch (err) {
    await conn.rollback();
    console.error("❌ Application insert error:", err);
    res.status(500).json({ error: "Server error" });
  } finally {
    conn.release();
  }
});





router.get("/career/:careerId", async (req, res) => {
  try {
    if (!req.session.user || !req.session.user.isEmployer) {
      return res.status(401).json({ error: "Employer not logged in properly" });
    }

    const careerId = parseInt(req.params.careerId, 10);
    if (!careerId) return res.status(400).json({ error: "Invalid careerId" });

    const employerId = req.session.user.userName; // fixed

    const [careerCheck] = await pool.execute(
      "SELECT id FROM careers WHERE id = ? AND userId = ?",
      [careerId, employerId]
    );

    if (!careerCheck.length) {
      return res.status(403).json({ error: "Unauthorized to view applications for this career" });
    }

    const [apps] = await pool.execute(
      `SELECT id, userName, firstName, lastName, email, phoneNo, resumePath, dateSubmitted
       FROM applications
       WHERE careerId = ?`,
      [careerId]
    );

    res.json(apps);

  } catch (err) {
    console.error("❌ Failed to load applications:", err);
    res.status(500).json({ error: "Server error" });
  }
});






router.get("/user/:userName", async (req, res) => {
  const { userName } = req.params;
  try {
    const [rows] = await pool.query(
      `SELECT
         aa.originalAppId    AS id,
         aa.resumePath,
         aa.dateSubmitted,
         aa.careerTitle      AS careerTitle,
         aa.companyName      AS company
       FROM applicant aa
       WHERE aa.userName = ?
       ORDER BY aa.dateSubmitted DESC`,
      [userName]
    );

    res.json(rows);
  } catch (err) {
    console.error("❌ Failed to fetch user applications (archive):", err);
    res.status(500).json({ error: "Server error" });
  }
});




module.exports = router;
