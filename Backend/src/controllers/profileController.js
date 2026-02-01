const User = require("../models/User");

// GET PROFILE
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// UPDATE PROFILE
// Backend: controllers/profileController.js

exports.updateProfile = async (req, res) => {
  try {
    const { fullName, email } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (fullName !== undefined) user.fullName = fullName;
    if (email !== undefined) user.email = email;

    if (req.file) {
      const baseUrl =
        process.env.SERVER_URL || "https://digiunix-ai-crm-backend.onrender.com";
      user.avatar = `${baseUrl}/uploads/${req.file.filename}`;
    }

    await user.save();

    const updatedUser = await User.findById(req.user.id).select("-password");

    res.json({
      success: true,
      user: updatedUser,
    });
  } catch (err) {
    console.error("Backend Error:", err);
    res.status(500).json({
      success: false,
      message: "Profile update failed",
    });
  }
};

// DELETE PROFILE
exports.deleteProfile = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user.id);
    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
