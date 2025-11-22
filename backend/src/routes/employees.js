const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const {
  listEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee
} = require('../controllers/employeeController');

router.use(authMiddleware);

router.get('/', listEmployees);           // GET /api/employees
router.get('/:id', getEmployee);          // GET /api/employees/:id
router.post('/', createEmployee);         // POST /api/employees
router.put('/:id', updateEmployee);       // PUT /api/employees/:id
router.delete('/:id', deleteEmployee);    // DELETE /api/employees/:id

module.exports = router;
