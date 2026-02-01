const express = require("express");
const {
  signup,
  signin,
  forgotPassword,
  resetPassword,
  getMe,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.post("/signup", signup);
router.post("/signin", signin);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

// Protected route (logged-in user)
router.get("/me", protect, getMe);

module.exports = router;
