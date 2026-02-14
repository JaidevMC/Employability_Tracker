const mongoose = require("mongoose");

const InternshipSchema = new mongoose.Schema({
  company: { type: String },
  role: { type: String },
  domain: { type: String },
  type: { type: String },
  duration: { type: Number },
  status: { type: String },
  paid: { type: String },
  description: { type: String }
});

const SkillSchema = new mongoose.Schema({
  skillName: String,
  category: String,
  level: String,
  experience: Number,
  usage: String
});

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  role: String,
  technologies: String,
  duration: String,
  teamSize: Number,
  status: String,
  link: String
});

const CertificationSchema = new mongoose.Schema({
    name: String,
    platform: String,
    domain: String,
    completionDate: Date,
    certificateUrl: String,
    type: String
});

const UserSchema = new mongoose.Schema({
  name: String,
  fieldType: String,
  email: String,
  password: String,
  role: { type: String, default: "employee" },

  skills: [SkillSchema],
  projects: [ProjectSchema],
  internships: [InternshipSchema],
  certifications: [CertificationSchema]
});

module.exports =
  mongoose.models.User || mongoose.model("User", UserSchema);
