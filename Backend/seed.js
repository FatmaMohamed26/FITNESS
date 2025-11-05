// seed.js
const mongoose = require('mongoose');
const Sport = require('./Models/sportModel');
const connectDB = require('./Config/db');

const sports = [
  { name: "Swimming" },
  { name: "Yoga" },
  { name: "CrossFit" },
  { name: "Boxing" },
  { name: "Calisthenics" },
  { name: "Diving" }
];

const seed = async () => {
  await connectDB();
  await Sport.deleteMany({});
  await Sport.insertMany(sports);
  console.log("Sports seeded!");
  mongoose.connection.close();
};

seed();
