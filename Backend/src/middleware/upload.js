const multer = require("multer");
const path = require("path");
const fs = require("fs"); // File system module import karein

// 1. Automatic Folder Creation Logic
const uploadDir = "uploads/";
if (!fs.existsSync(uploadDir)) {
    // Agar folder nahi hai toh banao
    fs.mkdirSync(uploadDir, { recursive: true });
    console.log("✅ 'uploads' directory created successfully");
}

// 2. Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Ab 'uploads/' folder guaranteed exist karega
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // Filename logic (unchanged)
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only jpeg, jpg, png allowed"), false);
  }
};

const upload = multer({ 
    storage, 
    fileFilter,
    limits: { fileSize: 1024 * 1024 * 5 } // Optional: 5MB limit
});

module.exports = upload;