// Middleware/adminAuthMiddleware.js
const { ADMIN_EMAIL, ADMIN_PASSWORD } = require("../Config/config");

const validateAdmin = (req, res, next) => {
  const { email, password } = req.headers; // من الهيدر

  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return res.status(403).json({ message: "Access denied. Not authorized." });
  }

  next();
};

module.exports = validateAdmin;
