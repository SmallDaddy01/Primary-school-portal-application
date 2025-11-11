const Result = require('../models/resultModel');

exports.createResult = async (req, res) => {
  try {
    const result = new Result(req.body);
    await result.save();
    res.status(201).json({ message: 'Result created successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create result' });
  }
};

exports.getPupilResults = async (req, res) => {
  const { pupil_id } = req.params;

  try {
    const results = await Result.find({ pupil_id });
    if (!results.length) {
      return res.status(404).json({ error: 'No results found for this pupil' });
    }
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching results' });
  }
};

exports.deleteResult = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Result.findByIdAndDelete(id);
    if (!result) {
      return res.status(404).json({ error: 'Result not found' });
    }
    res.json({ message: 'Result deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting result' });
  }
};
//edit result