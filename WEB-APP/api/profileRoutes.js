// api/profileRoutes.js
const express = require("express");
const router = express.Router();
const { profilePicUpload } = require("./uploadConfig");
const pool = require("../db/mysql");
const fs = require("fs");
const path = require("path");

// ✅ Upload profile picture & optionally update Employment Status + Years of Service
router.post("/upload-picture", profilePicUpload.single("profilePic"), async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: "Not logged in" });
  }

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const newImageUrl = "/uploads/profilePics/" + req.file.filename;
  const { employmentStatus, yearsOfService } = req.body; // optional

  try {
    // 1️⃣ Get old profile picture from DB
    const [rows] = await pool.execute(
      "SELECT profilePic FROM fullInformation WHERE userName = ?",
      [req.session.user.userName]
    );

    const oldImage = rows[0]?.profilePic;

    // 2️⃣ Delete old file if it exists and is not default
    if (oldImage && !oldImage.includes("default-profile.png")) {
      const oldPath = path.join(__dirname, "../public", oldImage);
      fs.unlink(oldPath, err => {
        if (err) console.warn("⚠️ Could not delete old profile picture:", err);
      });
    }

    // 3️⃣ Save new profile picture + optionally update employment fields
    await pool.execute(
      "UPDATE fullInformation SET profilePic = ?, employmentStatus = ?, yearsOfService = ? WHERE userName = ?",
      [newImageUrl, employmentStatus || null, yearsOfService || null, req.session.user.userName]
    );

    res.json({ success: true, imageUrl: newImageUrl });
  } catch (err) {
    console.error("❌ DB update error:", err);
    res.status(500).json({ error: "Database error" });
  }
});


// router.get("/me", async (req, res) => {
//   if (!req.session.user) {
//     return res.status(401).json({ error: "Not logged in" });
//   }

//   try {
//     // Fetch registration info
//     const [regRows] = await pool.execute(
//       `SELECT id, userName, firstName, lastName, personalEmail, gender
//        FROM registration
//        WHERE userName = ?`,
//       [req.session.user.userName]
//     );

//     if (!regRows.length) {
//       return res.status(404).json({ error: "User not found" });
//     }

//     const user = regRows[0];

//     // Fetch fullInformation if exists
//     const [infoRows] = await pool.execute(
//       `SELECT *
//        FROM fullInformation
//        WHERE userName = ?`,
//       [user.userName]
//     );

//     const fullInfo = infoRows.length ? infoRows[0] : {};

//     // Merge registration + fullInformation
//     res.json({
//       ...user,
//       ...fullInfo,
//       employmentStatus: fullInfo.employmentStatus || "Not Set"
//     });

//   } catch (err) {
//     console.error("❌ Error fetching user info:", err);
//     res.status(500).json({ error: "Database error" });
//   }
// });










// ✅ Get profile picture (with fallback to default)
router.get("/get-profile", async (req, res) => {
  try {
    const userName = req.session?.user?.userName;
    if (!userName) return res.status(401).json({ error: "Unauthorized" });

    const [rows] = await pool.query(
      "SELECT profilePic FROM fullInformation WHERE userName = ?",
      [userName]
    );

    let profilePic = rows[0]?.profilePic || "/images/default-profile.png";
    res.json({ profilePic });
  } catch (err) {
    console.error("❌ Get profile error:", err);
    res.status(500).json({ error: "Server error" });
  }
});




// POST /api/fullInformation/confirm
router.post("/confirm", async (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: "Not logged in" });
  }

  try {
    const userName = req.session.user.userName;

    // Values coming from frontend
    const { employmentStatus, yearsOfService } = req.body;

    // Validate incoming fields
    if (!employmentStatus || !yearsOfService) {
      return res.status(400).json({
        error: "Please fill Employment Status and Years of Service before confirming"
      });
    }

    // Get existing info (to check profilePic + confirmed)
    const [rows] = await pool.execute(
      `SELECT profilePic, profileConfirmed
       FROM fullInformation
       WHERE userName = ?`,
      [userName]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "User not found" });
    }

    const { profilePic, profileConfirmed } = rows[0];

    // If already confirmed → do nothing
    if (profileConfirmed) {
      return res.json({ success: true, message: "Already confirmed" });
    }

    // Must upload a profile picture first
    if (!profilePic ||
        profilePic.includes("default-profile.png") ||
        profilePic.includes("/images/default-profile")) {
      return res.status(400).json({
        error: "You must upload a profile picture first"
      });
    }

    // Final update → save new fields + lock confirmation
    await pool.execute(
      `UPDATE fullInformation 
       SET employmentStatus = ?, yearsOfService = ?, profileConfirmed = 1 
       WHERE userName = ?`,
      [employmentStatus, yearsOfService, userName]
    );

    res.json({ success: true });

  } catch (err) {
    console.error("❌ Confirm profile error:", err);
    res.status(500).json({ error: "Server error" });
  }
});



// POST /api/fullInformation/save-extra
router.post("/save-extra", async (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: "Not logged in" });

  const {
    employmentStatus,
    yearsOfService,
    position,
    company,
    industry,
    unemployedReason,
    underemployedJob,
    selfBusiness,
    selfRole,
    selfIndustry
  } = req.body;

  try {
    await pool.execute(
      `UPDATE fullInformation SET 
         employmentStatus = ?, 
         yearsOfService = ?,
         position = ?,
         company = ?,
         industry = ?,
         unemployedReason = ?,
         underemployedJob = ?,
         selfBusiness = ?,
         selfRole = ?,
         selfIndustry = ?
       WHERE userName = ?`,
      [
        employmentStatus || null,
        yearsOfService || null,
        position || null,
        company || null,
        industry || null,
        unemployedReason || null,
        underemployedJob || null,
        selfBusiness || null,
        selfRole || null,
        selfIndustry || null,
        req.session.user.userName
      ]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("❌ Save extra fields error:", err);
    res.status(500).json({ error: "Server error" });
  }
});



router.get("/fullInformation", async (req, res) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 100;
    const offset = (page - 1) * limit;
    const search = `%${req.query.search || ""}%`;

    // ✅ Query with correct params
    const [rows] = await pool.execute(
      `SELECT id, firstName, lastName, initial, suffix, gender, civilStatus,
              dateBirth, maiden, phoneNo, major, yearStarted, graduated,
              studentNo, profilePic
       FROM fullInformation
       WHERE firstName LIKE ? OR lastName LIKE ? OR studentNo LIKE ?
       ORDER BY id DESC
       LIMIT ? OFFSET ?`,
      [search, search, search, limit, offset]   // ✅ 5 params for 5 ?
    );

    // ✅ Count for pagination
    const [[{ count }]] = await pool.execute(
      `SELECT COUNT(*) as count
       FROM fullInformation
       WHERE firstName LIKE ? OR lastName LIKE ? OR studentNo LIKE ?`,
      [search, search, search]
    );

    res.json({
      rows,
      totalPages: Math.ceil(count / limit)
    });
  } catch (err) {
    console.error("❌ Error fetching fullInformation:", err);
    res.status(500).json({ error: "Database error" });
  }
});


module.exports = router;
