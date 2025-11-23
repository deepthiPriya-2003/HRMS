const express = require("express");
const router = express.Router();
const { User, Organisation } = require("../models");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// REGISTER ORGANISATION + ADMIN USER
router.post("/api/auth/register", async (req, res) => {
  try {
    const { orgName, name, email, password } = req.body;

    if (!orgName || !name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create Organisation
    const organisation = await Organisation.create({ name: orgName });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create Admin User
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      organisationId: organisation.id,
    });

    res.status(201).json({ message: "Organisation registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN
router.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, organisationId: user.organisationId },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
