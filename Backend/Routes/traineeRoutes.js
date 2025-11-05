const express = require("express");
const router = express.Router();
const { bookSession, getMyRegisteredSessions } = require("../Controllers/traineeController");

router.post("/:sportId/sessions/:sessionId/book", bookSession);
router.get("/my-sessions", getMyRegisteredSessions);

module.exports = router;

