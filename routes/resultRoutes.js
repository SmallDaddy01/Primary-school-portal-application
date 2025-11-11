const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');
const { adminProtect, protect } = require('../middleware/authMiddleware');

// Result Routes
router.post('/', adminProtect, resultController.createResult); // Create a result
router.get('/:pupil_id', protect, resultController.getPupilResults); // Get results for a specific pupil
router.delete('/:id', adminProtect, resultController.deleteResult); // Delete a result

module.exports = router;
