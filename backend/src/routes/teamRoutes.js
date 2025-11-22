const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const teamController = require("../controllers/teamController");

router.post("/", authMiddleware, teamController.createTeam);
router.get("/", authMiddleware, teamController.listTeams);
router.get("/:id", authMiddleware, teamController.getTeam);
router.put("/:id", authMiddleware, teamController.updateTeam);
router.delete("/:id", authMiddleware, teamController.deleteTeam);

module.exports = router;
