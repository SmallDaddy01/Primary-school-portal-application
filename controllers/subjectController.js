const Subject = require('../models/subjectModel');

exports.addSubject = async (req, res) => {
  const { subject_name, class: subjectClass, teacher_name } = req.body;

  try {
    const subject = new Subject({ subject_name, class: subjectClass, teacher_name });
    await subject.save();
    res.status(201).json({ message: 'Subject added successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add subject' });
  }
};

exports.getAllSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching subjects' });
  }
};

exports.deleteSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const subject = await Subject.findByIdAndDelete(id);
    if (!subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }
    res.json({ message: 'Subject deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting subject' });
  }
};
//update subject 