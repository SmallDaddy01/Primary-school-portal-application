const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const pupilRoutes = require('./routes/pupilRoutes');
const subjectRoutes = require('./routes/subjectRoutes');
const resultRoutes = require('./routes/resultRoutes');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const path = require('path');
const connectDB = require('./config/db');
dotenv.config();
const app = express();

if (!process.env.JWT_SECRET) {
    console.error("Invalid JWT Secret provided");
    process.exit(1); // Exit the process if JWT_SECRET is not defined
  }
  
  app.use(express.json()); // Parse JSON payloads
  app.use(cookieParser()); // Parse cookies
  app.use(bodyParser.urlencoded({ extended: true })); // Parse URL-encoded payloads
  app.use(cors({ origin: true, credentials: true })); // Enable CORS
  app.use(morgan('dev')); // Logging
   
// Serve static files from the uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Connect to the database
connectDB(); 



// Route middleware
app.use('/auth', authRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/pupils', pupilRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/results', resultRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong' });
});

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Primary School Portal API' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
