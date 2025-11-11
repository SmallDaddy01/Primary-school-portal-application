const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendActivationEmail } = require('../validations/activateAccount');
const { generateUniqueChars } = require('../validations/utils');

exports.register = async (req, res) => {
  const {
    fullname,
    username,
    email,
    password,
    class: pupilClass,
    roll_number,
    parent_email,
  } = req.body;

  try {
    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Check if this is the first user to register
    const isFirstUser = (await User.countDocuments()) === 0;

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Determine if this user is an admin or pupil based on fields provided
    const isAdmin = isFirstUser;
    const isPupil = !isFirstUser;

    // Generate an activation token and expiration time
    const activationToken = generateUniqueChars(20); // Generate the unique token
    const activationTokenExpires = Date.now() + 3600000; // Token expires in 1 hour (3600000ms)

    // Create a new user
    const user = new User({
      fullname,
      username: isAdmin ? username : undefined, // Only admins have usernames
      email,
      password: hashedPassword,
      class: isPupil ? pupilClass : undefined,
      roll_number: isPupil ? roll_number : undefined,
      parent_email: isPupil ? parent_email : undefined,
      profile_picture: req.file ? req.file.path : null, // Optional file upload
      isAdmin,
      isPupil,
      activationToken, // Store the activation token
      activationTokenExpires, // Store the expiration time
    });

    // Save the user
    await user.save();

    // Send activation email (optional)
    sendActivationEmail(email, activationToken);

    res.status(201).json({
      message: `${isAdmin ? 'Admin' : 'Pupil'} registered successfully. Please check your email to activate your account.`,
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed', details: error.message });
  }
};

