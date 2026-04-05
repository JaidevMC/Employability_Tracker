const express = require("express");
const router = express.Router();
const Submission = require("../models/Submission");
const sendNotification = require("../utils/notify");

const multer = require("multer");
const path = require("path");

/* STORAGE */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

/* ================= ADD ================= */

router.post("/add", upload.single("file"), async (req, res) => {
  try {

    const newSubmission = new Submission({
      userId: req.body.userId,
      name: req.body.name,
      type: req.body.type,
      title: req.body.title,
      fileUrl: req.file.filename
    });

    await newSubmission.save();
    await sendNotification(
  "admin",
  `${req.body.name} - ${req.body.type.toUpperCase()}:  submitted`,
  req.body.type
);

    res.json({ message: "Saved Successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

/* ================= GET USER ================= */

router.get("/user/:id", async (req, res) => {
  const data = await Submission.find({ userId: req.params.id });
  res.json(data);
});

/* ================= GET ALL (ADMIN) ================= */

router.get("/admin/all", async (req, res) => {
  const data = await Submission.find();
  res.json(data);
});

/* ================= UPDATE ================= */

router.put("/update/:id", async (req, res) => {
  try {
    const { approvalStatus, feedback } = req.body;
    const submission = await Submission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: "Not found" });
    }

    submission.approvalStatus = approvalStatus;
    submission.feedback = feedback;

    await submission.save();

    if (
      (submission.type === "resume" || submission.type === "report") &&
      (approvalStatus === "approved" || approvalStatus === "rejected")
    ) {
      await sendNotification(
        submission.userId,
        `${submission.type.toUpperCase()}:${approvalStatus}`,
        submission.type
      );
    }

    res.json({ message: "Updated" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;