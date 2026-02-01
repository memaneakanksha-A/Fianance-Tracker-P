const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name: String,
  role: String,
  target: Number
});

const salesTeamSchema = new mongoose.Schema({
  teamName: String,
  department: String,
  members: [memberSchema]  // Subdocuments
}, { timestamps: true });

module.exports = mongoose.model("SalesTeam", salesTeamSchema);
