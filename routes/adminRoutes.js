const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { adminProtect, protect } = require('../middleware/authMiddleware');

// Admin Routes
router.put('/:id', adminProtect, adminController.updateAdmin); // Update admin
router.delete('/:id', adminProtect, adminController.deleteAdmin); // Delete admin
router.get('/dashboard', protect, adminController.getDashboard); // Unified dashboard

module.exports = router;
 