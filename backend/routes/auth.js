const express = require("express");
const router = express.Router();
const User = require("../models/User");

/* ==============================
   REGISTER API
============================== */
router.post("/register", async (req, res) => {
  try {
    const { name, fieldType, email, password } = req.body;

    // Basic Validation
    if (!name || !fieldType || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    // Create new employee (default role = employee)
    const newUser = new User({
      name,
      fieldType,
      email,
      password,
      role: "employee"
    });


    await newUser.save();

    res.status(201).json({
      message: "User registered successfully"
    });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({
      message: "Server error"
    });
  }
});


/* ==============================
   LOGIN API
============================== */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    // Password check
    if (user.password !== password) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }

    // Success
    res.json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role || "employee"
      }
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({
      message: "Server error"
    });
  }
});

module.exports = router;
