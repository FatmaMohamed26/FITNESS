const Trainer = require('../models/trainerModel');
const Trainee = require('../models/traineeModel');
const { ADMIN_EMAIL, ADMIN_PASSWORD } = require("../Config/config");
// Admin login 
const adminLogin = (req, res) => {
  const { email, password } = req.body;
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    res.json({ message: "Admin logged in successfully", role: "admin" });
  } else {
    res.status(401).json({ message: "Invalid admin credentials" });
  }
};



const userLogin = async (req, res) => {
  const { email, name } = req.body; // نستخدم email و name فقط

  try {
    // نبحث أولاً في Trainer
    let user = await Trainer.findOne({ email, name });
    if (user) {
      return res.json({
        message: "Trainer logged in",
        role: "trainer",
        userId: user._id,
      });
    }

    // لو مش موجود في Trainer، نجرب في Trainee
    user = await Trainee.findOne({ email, name });
    if (user) {
      return res.json({
        message: "Trainee logged in",
        role: "trainee",
        userId: user._id,
      });
    }

    // لو مش موجود في أي موديل
    return res.status(401).json({ message: "Invalid credentials" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// تسجيل Trainer أو Trainee (SignUp)
const userSignUp = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    if (role === "trainer") {
      const existing = await Trainer.findOne({ email });
      if (existing) return res.status(400).json({ message: "Trainer already exists" });

      const newUser = new Trainer({ name, email, password });
      await newUser.save();
      return res.json({ message: "Trainer registered successfully", userId: newUser._id });
    } else if (role === "trainee") {
      const existing = await Trainee.findOne({ email });
      if (existing) return res.status(400).json({ message: "Trainee already exists" });

      const newUser = new Trainee({ name, email, password });
      await newUser.save();
      return res.json({ message: "Trainee registered successfully", userId: newUser._id });
    } else {
      return res.status(400).json({ message: "Invalid role" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Export كل الفانكشنز مرة واحدة
module.exports = {
  adminLogin,
  userLogin,
  userSignUp
};
