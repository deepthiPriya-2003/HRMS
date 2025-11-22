// backend/src/controllers/teamController.js

exports.createTeam = async (req, res) => {
  try {
    res.json({ message: "Team created" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listTeams = async (req, res) => {
  try {
    res.json({ message: "Teams list" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTeam = async (req, res) => {
  try {
    res.json({ message: `Team ${req.params.id}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateTeam = async (req, res) => {
  try {
    res.json({ message: `Updated team ${req.params.id}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTeam = async (req, res) => {
  try {
    res.json({ message: `Deleted team ${req.params.id}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
