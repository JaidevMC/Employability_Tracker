const mongoose = require("mongoose");

const SkillSchema = new mongoose.Schema({
  skillName: String,
  category: String,
  level: String,
  experience: Number,
  usage: String,
  approvalStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },
approvalDate: {
  type: Date
},
rejectionReason: {
  type: String
}
});

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  role: String,
  technologies: String,
  duration: String,
  teamSize: Number,
  status: String,
  link: String,
  approvalStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },
approvalDate: {
  type: Date
},
rejectionReason: {
  type: String
}
});

const InternshipSchema = new mongoose.Schema({
  company: String,
  role: String,
  domain: String,
  type: String,
  duration: Number,
  status: String,
  paid: String,
  description: String,
  approvalStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },
approvalDate: {
  type: Date
},
rejectionReason: {
  type: String
}
});

const CertificationSchema = new mongoose.Schema({
  name: String,
  platform: String,
  domain: String,
  completionDate: Date,
  certificateUrl: String,
  type: String,
  approvalStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },
approvalDate: {
  type: Date
},
rejectionReason: {
  type: String
}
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
  certifications: [CertificationSchema],
  attendance: {
  totalClasses: { type: Number, default: 0 },
  attendedClasses: { type: Number, default: 0 },
  records: [
    {
      date: String,
      day: String,
      period: String,
      time: String,
      status: String
    }
  ]
},
});

module.exports =
  mongoose.models.User || mongoose.model("User", UserSchema);
