const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");

/* GET ONLY UNREAD NOTIFICATIONS */
router.get("/:userId", async (req, res) => {
  try {
    const data = await Notification.find({
      userId: req.params.userId,
      isRead: false   // 🔥 FIX HERE
    }).sort({ createdAt: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* MARK AS READ */
router.put("/read/:id", async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
    res.json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;