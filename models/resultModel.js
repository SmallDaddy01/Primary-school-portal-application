const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  pupil_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Pupil', required: true },
  term: { type: String, required: true },
  academic_year: { type: String, required: true },
  subjects: [
    {
      subject_name: { type: String, required: true },
      marks_obtained: { type: Number, required: true },
      total_marks: { type: Number, required: true },
      grade: { type: String, required: true },
    },
  ],
  total_marks: { type: Number, required: true },
  percentage: { type: Number, required: true },
  overall_grade: { type: String, required: true },
});

module.exports = mongoose.model('Result', resultSchema);
