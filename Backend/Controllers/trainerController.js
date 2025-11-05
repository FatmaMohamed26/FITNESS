const Sport = require("../models/sportModel");
const Session = require("../models/sessionModel");
const Trainer = require("../models/trainerModel");
const Trainee = require("../models/traineeModel");

// Get all sports
const getSports = async (req, res) => {
  try {
    const sports = await Sport.find();
    res.json(sports);
  } catch (error) {
    res.status(500).json({ message: "Error fetching sports", error });
  }
};

// Register session
const registerSession = async (req, res) => {
  try {
    const { sportId, 
      trainerId, 
      trainerAge, 
      trainerSpecialization, 
      durationperweek, 
      startDate, 
      endDate, 
      times, 
      maxTrainees, 
      price 
    } = req.body;

    const session = new Session({
      sport: sportId,
      trainerId,
      trainer: {
        id: trainerId,
        age: trainerAge,
        specialization: trainerSpecialization
      },
      durationperweek: {
        d1: durationperweek.d1,
        d2: durationperweek.d2,
        d3: durationperweek.d3
      },
      date: {
        start: startDate,
        end: endDate
      },
      times,
      maxTrainees,
      price
    });
    await session.save();
    res.status(201).json({ message: "Session registered successfully", session });
  } catch (error) {
    res.status(500).json({ message: "Error registering session", error: error.message });
  }
};


// Get all sessions of a trainer
const getTrainerSessions = async (req, res) => {
  try {
    const { trainerId } = req.params;
    const sessions = await Session.find({ trainer: trainerId }).populate("sport");
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching trainer sessions", error });
  }
};

// Get My Works (sessions + trainees info)
const getMyWorks = async (req, res) => {
  try {
    const { trainerId } = req.params;
    const sessions = await Session.find({ trainer: trainerId })
      .populate("sport")
      .populate("trainees");

    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching works", error });
  }
};

module.exports = {
  getSports,
  registerSession,
  getTrainerSessions,
  getMyWorks
};
