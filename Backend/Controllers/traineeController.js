const Sport = require("../models/sportModel");
const Session = require("../models/sessionModel");
const Trainee = require("../models/traineeModel");
const bookSession = async (req, res) => {
  try {
    const { sportId, sessionId } = req.params;

    // 1) نتاكد الرياضة موجودة
    const sport = await Sport.findById(sportId);
    if (!sport) return res.status(404).json({ message: "Sport not found" });

    // 2) نجيب السيشن من Session collection
    const session = await Session.findById(sessionId);
    if (!session) return res.status(404).json({ message: "Session not found" });

    // 3) نضيف المتدرب
    session.trainees.push({
      id: req.body.id,
      age: req.body.age,
      weight: req.body.weight,
      height: req.body.height,
      healthCondition: req.body.healthCondition
    });

    await session.save();

    res.status(201).json({
      message: "✅ Session booked successfully!",
      sportName: sport.name,
      trainerId: session.trainer.id,
      start: session.date?.start,
      end: session.date?.end
    });
  } catch (error) {
    res.status(500).json({ message: "Error booking session", error: error.message });
  }
};


const getMyRegisteredSessions = async (req, res) => {
  try {
    const { email } = req.body;

    // 1) هات كل السيشنز اللي فيها trainee ايميله يساوي اللي في req.body
    const sessions = await Session.find({ "trainees.email": email })
      .populate("sport", "name")
      .populate("trainer.id", "name email");

    // 2) نحضر الداتا في شكل مرتب
    const mySessions = sessions.map(session => ({
      sportName: session.sport?.name,
      trainerName: session.trainer?.id?.name,
      start: session.date?.start,
      end: session.date?.end,
      price: session.price
    }));

    res.status(200).json(mySessions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching sessions", error: error.message });
  }
};


module.exports = { bookSession, getMyRegisteredSessions };
