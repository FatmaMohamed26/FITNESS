const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  sports: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Sport' }],
  trainerInfo: {
    age: Number,
    specialization: String
  },
  sessions: [ {id:{ type: mongoose.Schema.Types.ObjectId, ref: 'Session' }, 
    times: Number ,
    durationperweek: {
   d1: { type: String },
   d2: { type: String },
   d3: { type: String } } ,                  
   date : 
        {
          start : Date ,
          end : Date 
        }
      ,
       price: Number,
      maxTrainees: Number    
     }]
      });

module.exports = mongoose.model('Trainer', trainerSchema);
