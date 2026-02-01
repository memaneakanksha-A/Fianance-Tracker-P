const express = require("express");
const {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
} = require("../controllers/leadController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Protected routes
router.use(protect);

router.post("/", createLead);        // Create lead
router.get("/", getLeads);           // Get all leads
router.get("/:id", getLeadById);     // Get single lead
router.put("/:id", updateLead);      // Update lead
router.delete("/:id", deleteLead);   // Delete lead

module.exports = router;
