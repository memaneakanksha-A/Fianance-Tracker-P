const express = require("express");
const router = express.Router();
const { getProfile, updateProfile, deleteProfile } = require("../controllers/profileController");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload"); // multer config

// GET profile
router.get("/profile", protect, getProfile);

// UPDATE profile (optional avatar upload)
router.put("/profile/update", protect, upload.single("profileImage"), updateProfile);

// DELETE profile
router.delete("/profile", protect, deleteProfile);

module.exports = router;
