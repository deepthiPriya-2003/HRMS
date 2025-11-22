const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const {
  listTeams,
  createTeam,
  updateTeam,
  deleteTeam,
  assignEmployee,
  unassignEmployee
} = require('../controllers/teamController');

router.use(authMiddleware);

// CRUD routes
router.get('/', listTeams);           // GET /api/teams
router.post('/', createTeam);         // POST /api/teams
router.put('/:id', updateTeam);       // PUT /api/teams/:id
router.delete('/:id', deleteTeam);    // DELETE /api/teams/:id

// Assignment routes
router.post('/:teamId/assign', assignEmployee);    // POST /api/teams/:teamId/assign
router.delete('/:teamId/unassign', unassignEmployee); // DELETE /api/teams/:teamId/unassign

module.exports = router;
