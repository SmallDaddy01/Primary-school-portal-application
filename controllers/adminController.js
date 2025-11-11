const mongoose = require('mongoose');  // Import mongoose
const Admin = require('../models/adminModel');

// Update Admin
exports.updateAdmin = async (req, res) => {
  const { id } = req.params; // Admin ID to update
  const { fullname, username, email } = req.body; // Fields to update

  // Validate if the ID is a valid ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid Admin ID' });
  }

  try {
    const admin = await Admin.findByIdAndUpdate(
      id,
      { fullname, username, email },
      { new: true, runValidators: true }
    );

    if (!admin) {
      return res.status(404).json({ error: 'Admin not found' });
    }

    res.status(200).json({ message: 'Admin updated successfully', admin });
  } catch (error) {
    res.status(500).json({ error: 'Update failed', details: error.message });
  }
};

// Delete Admin
exports.deleteAdmin = async (req, res) => {
  const { id } = req.params; // Admin ID to delete

  // Validate if the ID is a valid ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid Admin ID' });
  }

  try {
    const admin = await Admin.findByIdAndDelete(id);

    if (!admin) {
      return res.status(404).json({ error: 'Admin not found' });
    }

    res.status(200).json({ message: 'Admin deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Deletion failed', details: error.message });
  }
};

// Unified Dashboard (for both Admin and Pupil)
exports.getDashboard = async (req, res) => {
  res.json({ message: 'Welcome to the Unified Dashboard' });
};
