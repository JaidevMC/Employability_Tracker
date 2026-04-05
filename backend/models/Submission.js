const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  name: String,

  type: {
    type: String,
    enum: ["resume", "report"]
  },

  title: String,

  fileUrl: String,   // PDF file name

  approvalStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },

  feedback: {
    type: String,
    default: ""
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports =
  mongoose.models.Submission ||
  mongoose.model("Submission", SubmissionSchema);