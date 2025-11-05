const mongoose = require('mongoose');

const traineeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  traineeInfo: {
    age: Number,
    weight: Number,
    height: Number,
    healthCondition: String
  },
  sessions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Session' }] // السيشنز اللي مسجل فيها
});

module.exports = mongoose.model('Trainee', traineeSchema);
