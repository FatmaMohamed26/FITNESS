// Routes/adminRoutes.js
const express = require("express");
const { getAdminReport } = require("../Controllers/reportController");
const validateAdmin = require("../Middleware/adminAuthMiddleware");

const router = express.Router();

// Protected admin report
router.get("/report", validateAdmin, getAdminReport);

module.exports = router;
