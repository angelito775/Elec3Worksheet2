const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
    match: [/^\d{4}-\d{5}$/, 'Student ID must use the YYYY-NNNNN format.']
  },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  course: { type: String, required: true, trim: true },
  year: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
    validate: {
      validator: Number.isInteger,
      message: 'Year must be a whole number.'
    }
  },
  section: { type: String, required: true, trim: true },
  contactNumber: {
    type: String,
    required: true,
    match: [/^09\d{9}$/, 'Contact number must be 11 digits and start with 09.']
  }
}, { timestamps: true });

studentSchema.index({ studentId: 1 }, { unique: true, sparse: true });

module.exports = mongoose.model('Student', studentSchema);
