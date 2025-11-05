const express = require("express");
const router = express.Router();
const {
  getSports,
  registerSession,
  getTrainerSessions,
  getMyWorks,
} = require("../Controllers/trainerController");

// GET all sports (أول ما يفتح الموقع)
router.get("/sports", getSports);

// POST register a new session (لما يسجل سيشن جديد)
router.post("/sessions/register", registerSession);

// GET all sessions for a trainer (تتعرض تحت الرياضة اللي سجل فيها)
router.get("/sessions/:trainerId", getTrainerSessions);

// GET My Works (الناف بار)
router.get("/:trainerId/my-works", getMyWorks);

module.exports = router;
