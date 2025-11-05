const express = require('express');
const router = express.Router();
const authController = require('../Controllers/authController');

// Admin Login
router.post('/admin-login', authController.adminLogin);

// User Login
router.post('/login', authController.userLogin);

// User SignUp
router.post('/signup', authController.userSignUp);

module.exports = router;
