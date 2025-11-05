// Controllers/reportController.js
const Sport = require("../models/sportModel");
const Session = require("../models/sessionModel");
const Trainer = require("../models/trainerModel");
const Trainee = require("../models/traineeModel");

const getAdminReport = async (req, res) => {
  try {
    // Details
    const sessions = await Session.find()
      .populate("sport", "name")
      .populate("trainer", "name email")
      .populate("trainees", "name email");

    // Statistics
    const totalSessions = await Session.countDocuments();
    const totalSports = await Sport.countDocuments();
    const totalTrainers = await Trainer.countDocuments();
    const totalTrainees = await Trainee.countDocuments();

    const popularSport = await Session.aggregate([
      { $group: { _id: "$sport", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    const popularTrainer = await Session.aggregate([
      { $unwind: "$trainees" },
      { $group: { _id: "$trainer", totalTrainees: { $sum: 1 } } },
      { $sort: { totalTrainees: -1 } },
      { $limit: 1 }
    ]);

    res.json({
      details: sessions,
      statistics: {
        totalSessions,
        totalSports,
        totalTrainers,
        totalTrainees,
        popularSport,
        popularTrainer
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAdminReport };
