const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/salesTeamController");

// Team routes
router.post("/create", ctrl.createTeam);
router.get("/", ctrl.getTeams);
router.get("/dashboard", ctrl.dashboardStats);
router.put("/:teamId", ctrl.updateTeam);        // Edit team
router.delete("/:teamId", ctrl.deleteTeam);     // Delete team

// Member routes
router.post("/:teamId/member", ctrl.addMember);
router.put("/:teamId/member/:memberId", ctrl.updateMember);   // Edit member
router.delete("/:teamId/member/:memberId", ctrl.deleteMember); // Delete member

module.exports = router;
