const express = require("express");
const router = express.Router();
const User = require("../models/User");
const sendNotification = require("../utils/notify");

/* ========================================
   ADD SKILL (Default: pending)
======================================== */
router.post("/add-skill/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.skills.push({
      skillName: req.body.skillName,
      category: req.body.category,
      level: req.body.level,
      experience: req.body.experience,
      usage: req.body.usage,
      approvalStatus: "pending"
    });

    await user.save();
    await sendNotification(
  "admin",   // 🔥 special id for admin
  `${user.name} - Skill: ${req.body.skillName} submitted`,
  "skill"
);
    res.json({ message: "Skill submitted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error submitting skill" });
  }
});


/* ========================================
   ADD PROJECT (Default: pending)
======================================== */
router.post("/add-project/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.projects.push({
      title: req.body.title,
      description: req.body.description,
      role: req.body.role,
      technologies: req.body.technologies,
      duration: req.body.duration,
      teamSize: req.body.teamSize,
      status: req.body.status,
      link: req.body.link,
      approvalStatus: "pending"
    });

    await user.save();
    await sendNotification(
  "admin",
  `${user.name} - Project: ${req.body.title} submitted`,
  "project"
);
    res.json({ message: "Project submitted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error submitting project" });
  }
});


/* ========================================
   ADD INTERNSHIP (Default: pending)
======================================== */
router.post("/add-internship/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.internships.push({
      company: req.body.company,
      role: req.body.role,
      domain: req.body.domain,
      type: req.body.type,
      duration: Number(req.body.duration),
      status: req.body.status,
      paid: req.body.paid,
      description: req.body.description,
      approvalStatus: "pending"
    });

    await user.save();
    await sendNotification(
  "admin",
  `${user.name} - Internship: ${req.body.company} submitted`,
  "internship"
);
    res.json({ message: "Internship submitted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error submitting internship" });
  }
});


/* ========================================
   ADD CERTIFICATION (Default: pending)
======================================== */
router.post("/add-certification/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.certifications.push({
      name: req.body.name,
      platform: req.body.platform,
      domain: req.body.domain,
      completionDate: req.body.completionDate,
      certificateUrl: req.body.certificateUrl,
      type: req.body.type,
      approvalStatus: "pending"
    });

    await user.save();
    await sendNotification(
  "admin",
  `${user.name} - Certification:  submitted`,
  "certification"
);
    res.json({ message: "Certification submitted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error submitting certification" });
  }
});


/* ========================================
   GET ALL EMPLOYEES (Admin)
======================================== */
router.get("/admin/all-users", async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

router.put("/update/:id", async (req, res) => {
  await Experience.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Updated" });
});


/* ========================================
   ADMIN APPROVAL ROUTES (FIXED)
======================================== */

// SKILL
router.put("/admin/update-skill-status/:userId/:skillId", async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;

    const user = await User.findById(req.params.userId);
    const skill = user.skills.id(req.params.skillId);

    skill.approvalStatus = status;

    if (status === "approved") {
      skill.approvalDate = new Date();
      skill.rejectionReason = "";
    }

    if (status === "rejected") {
      skill.approvalDate = null;
      skill.rejectionReason = rejectionReason || "";
    }

    await user.save();
    if (status === "approved" || status === "rejected") {
  await sendNotification(
    user._id,
    `Skill: ${skill.skillName} - ${status}`,
    "skill"
  );
}
    res.json({ message: "Skill status updated" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating skill status" });
  }
});


// PROJECT
router.put("/admin/update-project-status/:userId/:projectId", async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;

    const user = await User.findById(req.params.userId);
    const project = user.projects.id(req.params.projectId);

    project.approvalStatus = status;

    if (status === "approved") {
      project.approvalDate = new Date();
      project.rejectionReason = "";
    }

    if (status === "rejected") {
      project.approvalDate = null;
      project.rejectionReason = rejectionReason || "";
    }

    await user.save();
    if (status === "approved" || status === "rejected") {
      await sendNotification(
        user._id,
        `Project:  ${status}`,
        "project"
      );
    }
    res.json({ message: "Project status updated" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating project status" });
  }
});


// INTERNSHIP
router.put("/admin/update-internship-status/:userId/:internshipId", async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;

    const user = await User.findById(req.params.userId);
    const internship = user.internships.id(req.params.internshipId);

    internship.approvalStatus = status;

    if (status === "approved") {
      internship.approvalDate = new Date();
      internship.rejectionReason = "";
    }

    if (status === "rejected") {
      internship.approvalDate = null;
      internship.rejectionReason = rejectionReason || "";
    }

    await user.save();
    if (status === "approved" || status === "rejected") {
  await sendNotification(
    user._id,
    `Internship:  ${status}`,
    "internship"
  );
}
    res.json({ message: "Internship status updated" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating internship status" });
  }
});


// CERTIFICATION
router.put("/admin/update-certification-status/:userId/:certId", async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;

    const user = await User.findById(req.params.userId);
    const cert = user.certifications.id(req.params.certId);

    cert.approvalStatus = status;

    if (status === "approved") {
      cert.approvalDate = new Date();
      cert.rejectionReason = "";
    }

    if (status === "rejected") {
      cert.approvalDate = null;
      cert.rejectionReason = rejectionReason || "";
    }

    await user.save();
    if (status === "approved" || status === "rejected") {
  await sendNotification(
    user._id,
    `Certification: ${status}`,
    "certification"
  );
}
    res.json({ message: "Certification status updated" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating certification status" });
  }
});

router.put("/admin/update-attendance/:userId", async (req, res) => {

  try {

    const { status, date, period } = req.body;

    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.attendance) {
      user.attendance = {
        totalClasses: 0,
        attendedClasses: 0,
        records: []
      };
    }

    const periodTimes = {
      "1": "9:00 - 9:50",
      "2": "9:50 - 10:40",
      "3": "10:40 - 11:30",
      "4": "11:30 - 12:20",
      "5": "1:10 - 2:00",
      "6": "2:00 - 2:50",
      "7": "2:50 - 3:40"
    };

    const formattedDate = String(date).slice(0, 10);
    const formattedPeriod = String(period);

    // find existing record for same date + period
    let record = user.attendance.records.find(
      r =>
        String(r.date).slice(0,10) === formattedDate &&
        String(r.period) === formattedPeriod
    );

    if (record) {

      // update status
      record.status = status;

    } else {

      // create new record
      user.attendance.records.push({
        date: formattedDate,
        day: new Date(formattedDate).toLocaleDateString("en-US", { weekday: "long" }),
        period: formattedPeriod,
        time: periodTimes[formattedPeriod],
        status
      });

    }

    // recalculate totals
    user.attendance.totalClasses = user.attendance.records.length;

    user.attendance.attendedClasses =
      user.attendance.records.filter(r => r.status === "present").length;

    await user.save();

    res.json({ message: "Attendance updated successfully" });

  } catch (err) {

    console.error(err);
    res.status(500).json({ message: "Server error" });

  }

});
router.put("/admin/remove-attendance/:userId", async (req, res) => {

  try {

    const { date, period } = req.body;

    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.attendance) {
      return res.json({ message: "No attendance found" });
    }

    const formattedDate = String(date).slice(0,10);
    const formattedPeriod = String(period);

    const record = user.attendance.records.find(
      r =>
        String(r.period) === formattedPeriod
    );

    if (record) {

      // update counters
      user.attendance.totalClasses -= 1;

      if (record.status === "present") {
        user.attendance.attendedClasses -= 1;
      }

      // remove record
      user.attendance.records = user.attendance.records.filter(
        r =>
          !(String(r.date).slice(0,10) === formattedDate &&
            String(r.period) === formattedPeriod)
      );

    }

    await user.save();

    res.json({ message: "Attendance removed successfully" });

  } catch (err) {

    console.error(err);
    res.status(500).json({ message: "Server error" });

  }

});
router.get("/:userId", async (req, res) => {
  try {

    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "User ID missing" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Ensure attendance object always exists
    if (!user.attendance) {
      user.attendance = {
        totalClasses: 0,
        attendedClasses: 0,
        records: []
      };
    }

    res.json(user);

  } catch (err) {

    console.error("GET USER ERROR:", err);
    res.status(500).json({ message: "Error fetching user data" });

  }
});

module.exports = router;