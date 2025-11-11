const Pupil = require('../models/pupilModel');
const Result = require('../models/resultModel');

// Unified Dashboard (for both Admin and Pupil)
exports.getPupilDashboard = async (req, res) => {
  res.json({ message: 'Welcome to the Unified Dashboard' });
};

// Get Pupil Profile
exports.getPupilProfile = async (req, res) => {
  try {
    const pupil = await Pupil.findById(req.user.id);
    if (!pupil) {
      return res.status(404).json({ error: 'Pupil not found' });
    }
    res.json(pupil);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching pupil profile' });
  }
};

// View Pupil Results
exports.viewResults = async (req, res) => {
  const { term, academic_year } = req.query;

  try {
    const results = await Result.find({
      pupil_id: req.user.id,
      ...(term && { term }),
      ...(academic_year && { academic_year }),
    });

    if (results.length === 0) {
      return res.status(404).json({ error: 'No results found' });
    }

    res.json({ message: 'Results retrieved successfully', results });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching results', details: error.message });
  }
};
