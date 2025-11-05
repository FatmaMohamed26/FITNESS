const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  sport: { type: mongoose.Schema.Types.ObjectId, ref: 'Sport', required: true },
  trainer: {
    id : { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer', required: true },
    age: Number,
    specialization: String} ,
  trainees: [{
    id :{ type: mongoose.Schema.Types.ObjectId, ref: 'Trainee' },
     age: Number,
    weight: Number,
    height: Number,
    healthCondition: String }
  ],
  times : Number , 
  durationperweek: {
   d1: { type: String },
   d2: { type: String },
   d3: { type: String }
},
  date : 
        {
          start : Date ,
          end : Date 
        },
        price: Number,
      maxTrainees: Number
});
module.exports = mongoose.model('Session', sessionSchema);

