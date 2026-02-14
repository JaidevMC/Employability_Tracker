const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ADD SKILL
router.post("/add-skill/:userId", async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("USER ID:", req.params.userId);

    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.skills.push({
      skillName: req.body.skillName,
      category: req.body.category,
      level: req.body.level,
      experience: req.body.experience,
      usage: req.body.usage
    });

    await user.save();

    res.json({ message: "Skill added successfully" });

  } catch (err) {
    console.error("ADD SKILL ERROR:", err);
    res.status(500).json({ message: "Error adding skill" });
  }
});
// GET USER DATA
router.get("/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user data" });
  }
});
// DELETE SKILL
router.delete("/delete-skill/:userId/:skillId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    user.skills = user.skills.filter(
      skill => skill._id.toString() !== req.params.skillId
    );

    await user.save();

    res.json({ message: "Skill deleted" });

  } catch (err) {
    res.status(500).json({ message: "Error deleting skill" });
  }
});
// UPDATE SKILL
router.put("/edit-skill/:userId/:skillId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    const skill = user.skills.id(req.params.skillId);

    skill.skillName = req.body.skillName;
    skill.category = req.body.category;
    skill.level = req.body.level;
    skill.experience = req.body.experience;
    skill.usage = req.body.usage;

    await user.save();

    res.json({ message: "Skill updated successfully" });

  } catch (err) {
    res.status(500).json({ message: "Error updating skill" });
  }
});


// ADD PROJECT
router.post("/add-project/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.projects.push({
      title: req.body.title,
      description: req.body.description,
      role: req.body.role,
      technologies: req.body.technologies,
      duration: req.body.duration,
      teamSize: req.body.teamSize,
      status: req.body.status,
      link: req.body.link
    });

    await user.save();

    res.json({ message: "Project added successfully" });

  } catch (err) {
    console.error("ADD PROJECT ERROR:", err);
    res.status(500).json({ message: "Error adding project" });
  }
});


// ADD INTERNSHIP
router.post("/add-internship/:userId", async (req, res) => {
  try {
    console.log("SCHEMA CHECK:", User.schema.obj.internships);
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (!Array.isArray(user.internships)) {
      user.internships = [];
    }

    user.internships.push({
      company: req.body.company,
      role: req.body.role,
      domain: req.body.domain,
      type: req.body.type,
      duration: Number(req.body.duration),
      status: req.body.status,
      paid: req.body.paid,
      description: req.body.description
    });

    await user.save();

    res.json({ message: "Internship added successfully" });

  } catch (err) {
    console.error("ADD INTERNSHIP ERROR:", err);
    res.status(500).json({ message: "Error adding internship" });
  }
});


// ADD CERTIFICATION
router.post("/add-certification/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.certifications.push({
      name: req.body.name,
      platform: req.body.platform,
      domain: req.body.domain,
      completionDate: req.body.completionDate,
      certificateUrl: req.body.certificateUrl,
      type: req.body.type
    });
    await user.save();

    res.json({ message: "Certification added successfully" });

  } catch (err) {
    console.error("ADD CERTIFICATION ERROR:", err);
    res.status(500).json({ message: "Error adding certification" });
  }
});
// GET ALL USERS (Admin)
router.get("/admin/all-users", async (req, res) => {
  try {
    const users = await User.find({ role: "employee" });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users" });
  }
});




module.exports = router;
