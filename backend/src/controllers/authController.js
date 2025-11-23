// backend/src/controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Organisation, User, Log } = require('../models');

module.exports.register = async (req, res) => {
  try {
    const { orgName, adminName, email, password } = req.body;

    // Check if organisation already exists
    const existingOrg = await Organisation.findOne({ where: { name: orgName } });
    if (existingOrg) {
      return res.status(400).json({ message: 'Organisation already exists' });
    }

    // Create organisation
    const organisation = await Organisation.create({ name: orgName });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create admin user
    const user = await User.create({
      name: adminName,
      email,
      password_hash: hashedPassword,
      organisation_id: organisation.id
    });

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, orgId: organisation.id },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    // Log organisation creation
    await Log.create({
      organisation_id: organisation.id,
      user_id: user.id,
      action: 'organisation_created',
      meta: { organisationId: organisation.id, userId: user.id }
    });

    res.status(201).json({ token, user, organisation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports.login = async (req, res) => {
  try {
    const { email, orgName, password } = req.body;

    // Find organisation
    const organisation = await Organisation.findOne({ where: { name: orgName } });
    if (!organisation) {
      return res.status(404).json({ message: 'Organisation not found' });
    }

    // Find user in that organisation
    const user = await User.findOne({ where: { email, organisation_id: organisation.id } });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Compare password
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, orgId: organisation.id },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    // Log login action
    await Log.create({
      organisation_id: organisation.id,
      user_id: user.id,
      action: 'user_logged_in',
      meta: { userId: user.id }
    });

    res.status(200).json({ token, user, organisation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
