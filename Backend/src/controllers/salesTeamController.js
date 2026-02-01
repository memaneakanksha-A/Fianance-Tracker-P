const SalesTeam = require("../models/SalesTeam");

/* Create Team */
exports.createTeam = async (req, res) => {
  try {
    const team = await SalesTeam.create(req.body);
    res.status(201).json(team);
  } catch (err) {
    res.status(500).json({ message: "Error creating team", error: err.message });
  }
};

/* Add Member */
exports.addMember = async (req, res) => {
  try {
    const { teamId } = req.params;
    const team = await SalesTeam.findById(teamId);
    if (!team) return res.status(404).json({ message: "Team not found" });

    team.members.push(req.body);
    await team.save();
    res.json(team);
  } catch (err) {
    res.status(500).json({ message: "Error adding member", error: err.message });
  }
};

/* Get all teams */
exports.getTeams = async (req, res) => {
  try {
    const teams = await SalesTeam.find();
    res.json(teams);
  } catch (err) {
    res.status(500).json({ message: "Error fetching teams", error: err.message });
  }
};

/* Dashboard stats */
exports.dashboardStats = async (req, res) => {
  try {
    const teams = await SalesTeam.find();
    const totalTeams = teams.length;
    let totalMembers = 0;
    let totalTarget = 0;

    teams.forEach(team => {
      totalMembers += team.members.length;
      team.members.forEach(m => totalTarget += m.target);
    });

    res.json({ totalTeams, totalMembers, totalTarget, teams });
  } catch (err) {
    res.status(500).json({ message: "Error fetching dashboard", error: err.message });
  }
};

/* Update Team */
exports.updateTeam = async (req, res) => {
  try {
    const updatedTeam = await SalesTeam.findByIdAndUpdate(req.params.teamId, req.body, { new: true });
    if (!updatedTeam) return res.status(404).json({ message: "Team not found" });
    res.json({ message: "Team updated", team: updatedTeam });
  } catch (err) {
    res.status(500).json({ message: "Error updating team", error: err.message });
  }
};

/* Delete Team */
exports.deleteTeam = async (req, res) => {
  try {
    const deletedTeam = await SalesTeam.findByIdAndDelete(req.params.teamId);
    if (!deletedTeam) return res.status(404).json({ message: "Team not found" });
    res.json({ message: "Team deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting team", error: err.message });
  }
};

/* Update Member */
exports.updateMember = async (req, res) => {
  try {
    const { teamId, memberId } = req.params;
    const team = await SalesTeam.findById(teamId);
    if (!team) return res.status(404).json({ message: "Team not found" });

    const member = team.members.id(memberId);
    if (!member) return res.status(404).json({ message: "Member not found" });

    Object.assign(member, req.body); // Update member fields
    await team.save();
    res.json({ message: "Member updated", member });
  } catch (err) {
    res.status(500).json({ message: "Error updating member", error: err.message });
  }
};

/* Delete Member */
exports.deleteMember = async (req, res) => {
  try {
    const { teamId, memberId } = req.params;
    const team = await SalesTeam.findById(teamId);
    if (!team) return res.status(404).json({ message: "Team not found" });

    const member = team.members.id(memberId);
    if (!member) return res.status(404).json({ message: "Member not found" });

    team.members.pull(memberId); // safer than member.remove()
    await team.save();

    res.json({ message: "Member deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting member", error: err.message });
  }
};
