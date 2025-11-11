const express = require('express');
const router = express.Router();
const pupilController = require('../controllers/pupilController');
const { protect } = require('../middleware/authMiddleware'); 


router.get('/dashboard', protect, pupilController.getPupilDashboard); 
router.get('/profile', protect, pupilController.getPupilProfile); 
router.get('/results', protect, pupilController.viewResults); 

module.exports = router;
