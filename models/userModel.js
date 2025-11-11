const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullname: String,
  username: String,
  email: { type: String, unique: true },
  password: String,
  class: String,
  roll_number: String,
  parent_email: String,
  profile_picture: String,  // Store path to uploaded profile picture
  isAdmin: Boolean,
  isPupil: Boolean,
  activationToken: String,  // Store activation token
  activationTokenExpires: Date,  // Store activation token expiration time
  isActivated: { type: Boolean, default: false },  // Activation status
});

