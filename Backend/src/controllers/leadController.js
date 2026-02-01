const Lead = require("../models/Lead");
const mongoose = require("mongoose");

// Create a new lead
exports.createLead = async (req, res) => {
  try {
    const { name, email, phone, source, status, amount, category } = req.body;

    const lead = await Lead.create({
      name,
      email,
      phone,
      source,
      status,
      amount,
      category,
      assignedTo: req.user.id, // user creating the lead
    });

    res.status(201).json({ message: "Lead created", lead });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create lead" });
  }
};

// Get all leads for logged-in user
exports.getLeads = async (req, res) => {
  try {
    const leads = await Lead.find({ assignedTo: req.user.id });
    res.json({ leads });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch leads" });
  }
};

// Get a single lead by ID
exports.getLeadById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid lead ID" });
    }
    const lead = await Lead.findOne({ _id: req.params.id, assignedTo: req.user.id });
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    res.json(lead);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch lead" });
  }
};

// Update a lead
exports.updateLead = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid lead ID" });
    }
    const lead = await Lead.findOneAndUpdate(
      { _id: req.params.id, assignedTo: req.user.id },
      req.body,
      { new: true }
    );

    if (!lead) return res.status(404).json({ message: "Lead not found" });
    res.json({ message: "Lead updated", lead });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update lead" });
  }
};

// Delete a lead
exports.deleteLead = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid lead ID" });
    }
    const lead = await Lead.findOneAndDelete({ _id: req.params.id, assignedTo: req.user.id });
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    res.json({ message: "Lead deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete lead" });
  }
};
