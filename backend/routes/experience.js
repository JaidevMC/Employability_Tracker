const express = require("express");
const router = express.Router();
const Experience = require("../models/Experience");
const sendNotification = require("../utils/notify");

/* ================= ADD ================= */
router.post("/add", async (req, res) => {
  try {
    const newExp = new Experience(req.body);
    await sendNotification(
  "admin",
  `${req.body.name} - Experience: ${req.body.company} submitted`,
  "experience"
);
    await newExp.save();
    res.json({ message: "Experience added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= GET USER ================= */
router.get("/user/:id", async (req, res) => {
  try {
    const data = await Experience.find({ userId: req.params.id }).sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}); 

router.put("/update/:id", async (req, res) => {
  try {
    const exp = await Experience.findById(req.params.id);

    if (!exp) {
      return res.status(404).json({ message: "Not found" });
    }
    exp.status = req.body.status || exp.status;

    await exp.save();
    if (exp.status === "completed" || exp.status === "rejected") {
      await sendNotification(
        exp.userId,
        `Experience: ${exp.status}`,
        "experience"
      );
    }

    res.json(exp);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= DELETE ================= */
router.delete("/delete/:id", async (req, res) => {
  try {
    await Experience.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/admin/all", async (req, res) => {
  const data = await Experience.find().sort({ createdAt: -1 });
  res.json(data);
});
module.exports = router;