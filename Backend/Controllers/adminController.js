// Controllers/adminAuthController.js
const { ADMIN_EMAIL, ADMIN_PASSWORD } = require("../Config/config");

// Middleware to check admin credentials
const validateAdmin = (req, res, next) => {
  const { email, password } = req.headers;

  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return res.status(403).json({ message: "Access denied. Not authorized." });
  }

  next(); // لو صح يدخل للراوت اللي بعده
};

module.exports = { validateAdmin };
