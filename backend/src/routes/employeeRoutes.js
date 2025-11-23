const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const employeeController = require('../controllers/employeeController');

// List employees
router.get('/', authMiddleware, employeeController.listEmployees);

// Get one employee
router.get('/:id', authMiddleware, employeeController.getEmployee);

// Create employee
router.post('/', authMiddleware, employeeController.createEmployee);

// Update employee
router.put('/:id', authMiddleware, employeeController.updateEmployee);

// Delete employee
router.delete('/:id', authMiddleware, employeeController.deleteEmployee);

module.exports = router;
