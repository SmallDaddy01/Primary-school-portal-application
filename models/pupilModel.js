const mongoose = require('mongoose');

const pupilSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  class: { type: String, required: true },
  roll_number: { type: String, required: true, unique: true },
  parent_email: { type: String, required: true },
  password: { type: String, required: true },
  profile_picture: { type: String },
});

module.exports = mongoose.model('Pupil', pupilSchema);
