const Joi = require('joi');


const adminValidation = {
  registerAdminSchema: Joi.object({
    fullname: Joi.string().required(),
    username: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  }),
  loginAdminSchema: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
};


const pupilValidation = {
  registerPupilSchema: Joi.object({
    fullname: Joi.string().required(),
    class: Joi.string().required(),
    roll_number: Joi.string().required(),
    parent_email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    profile_picture: Joi.string().optional(),
  }),
};


const subjectValidation = {
  createSubjectSchema: Joi.object({
    subject_name: Joi.string().required(),
    class: Joi.string().required(),
    teacher_name: Joi.string().required(),
  }),
};


const resultValidation = {
  createResultSchema: Joi.object({
    pupil_id: Joi.string().required(),
    term: Joi.string().required(),
    academic_year: Joi.string().required(),
    subjects: Joi.array()
      .items(
        Joi.object({
          subject_name: Joi.string().required(),
          marks_obtained: Joi.number().min(0).required(),
          total_marks: Joi.number().min(1).required(),
          grade: Joi.string().required(),
        })
      )
      .required(),
    total_marks: Joi.number().min(0).required(),
    percentage: Joi.number().min(0).max(100).required(),
    overall_grade: Joi.string().required(),
  }),
};

module.exports = {
  adminValidation,
  pupilValidation,
  subjectValidation,
  resultValidation,
};
