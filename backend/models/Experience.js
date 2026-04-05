const mongoose = require("mongoose");

const ExperienceSchema = new mongoose.Schema({
  userId: String,
  name: String,

  company: String,
  role: String,
  date: String,

  rounds: Number,
  difficulty: String, 
  questions: String,
  experience: String,

  status: {
    type: String,
    enum: ["completed", "rejected", "waiting"],
    default: "waiting"
  },

  feedback: {
    type: String,
    default: ""
  }

}, { timestamps: true });

module.exports = mongoose.model("Experience", ExperienceSchema);