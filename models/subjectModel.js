const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  subject_name: { type: String, required: true },
  class: { type: String, required: true },
  teacher_name: { type: String, required: true },
});

module.exports = mongoose.model('Subject', subjectSchema);
