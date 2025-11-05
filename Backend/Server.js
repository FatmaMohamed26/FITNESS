const express = require('express');
const cors = require('cors');
const connectDB = require('./Config/db');


const authRoutes = require('./Routes/authRoutes');
const trainerRoutes = require("./Routes/trainerRoutes"); 
const traineeRoutes = require("./Routes/traineeRoutes");
const adminRoutes = require("./Routes/adminRouter");

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use('/auth', authRoutes);          // signup/login/admin-login
app.use('/trainer', trainerRoutes);    // trainer related
app.use('/trainee', traineeRoutes);    // trainee related
app.use('/admin', adminRoutes);        // admin related

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
