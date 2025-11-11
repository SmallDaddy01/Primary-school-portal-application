const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subjectController');
const { adminProtect, protect } = require('../middleware/authMiddleware');

// Subject Routes
router.post('/', adminProtect, subjectController.addSubject); // Add a subject
router.get('/', protect, subjectController.getAllSubjects); // Get all subjects
router.delete('/:id', adminProtect, subjectController.deleteSubject); // Delete a subject

module.exports = router;
