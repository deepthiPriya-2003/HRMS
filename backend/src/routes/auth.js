
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

router.post('/api/auth/register', register); // POST /api/auth/register
router.post('/api/auth/login', login);       // POST /api/auth/login

module.exports = router;
