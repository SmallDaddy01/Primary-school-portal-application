const express = require('express');
const router = express.Router();
const multer = require('../middleware/uploadMiddleware'); // For file uploads
const authController = require('../controllers/authController');

// Routes
router.post('/register', multer.single('profile_picture'), authController.register); // Register route for both Admin and Pupil
router.post('/login', authController.login); // Login route for both Admin and Pupil
router.get('/activate/:activationToken', authController.activate); // Account activation route

module.exports = router;
