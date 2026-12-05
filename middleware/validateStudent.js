const Joi = require('joi');

const studentSchema = Joi.object({
  studentId: Joi.string().pattern(/^\d{4}-\d{5}$/).required(),
  name: Joi.string().trim().required(),
  email: Joi.string().trim().lowercase().email().required(),
  course: Joi.string().trim().required(),
  year: Joi.number().integer().min(1).max(5).required(),
  section: Joi.string().trim().required(),
  contactNumber: Joi.string().pattern(/^09\d{9}$/).required()
});

const validateStudent = (req, res, next) => {
  const { error, value } = studentSchema.validate(req.body, {
    abortEarly: false,
    allowUnknown: false
  });

  if (error) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: error.details.map(detail => detail.message)
    });
  }

  req.body = value;
  next();
};

module.exports = validateStudent;
