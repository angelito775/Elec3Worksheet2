const Student = require('../models/Student'); 
 
const handleError = (res, error) => {   if (error.code === 11000) {     return res.status(409).json({ 
      message: 'A unique field value already exists.' 
    });   } 
  if (error.name === 'ValidationError') { 
    return res.status(400).json({ message: error.message }); 
  } 
  console.error(error); 
  return res.status(500).json({ message: 'Server error' }); 
}; 
 
const createStudent = async (req, res) => {   try { 
    const student = await Student.create(req.body); 
    return res.status(201).json({ 
      message: 'Student created successfully', student 
    }); 
  } catch (error) { 
    return handleError(res, error); 
  } 
}; 
 
const getStudents = async (req, res) => {   try { 
    const students = await Student.find(); 
    return res.status(200).json({ count: students.length, students }); 
  } catch (error) { 
    return handleError(res, error); 
  } 
}; 
 
const getStudentById = async (req, res) => {   try { 
    const student = await Student.findById(req.params.id);     if (!student) { 
      return res.status(404).json({ message: 'Student not found' }); 
    } 
    return res.status(200).json(student); 
  } catch (error) { 
    return handleError(res, error); 
  } }; 

  const updateStudent = async (req, res) => {   try { 
    const student = await Student.findByIdAndUpdate( 
      req.params.id,       { $set: req.body }, 
      { returnDocument: 'after', runValidators: true }
    );     if (!student) { 
      return res.status(404).json({ message: 'Student not found' }); 
    } 
    return res.status(200).json({ 
      message: 'Student updated successfully', student 
    }); 
  } catch (error) { 
    return handleError(res, error); 
  } 
}; 
 
const deleteStudent = async (req, res) => {   try { 
    const student = await Student.findByIdAndDelete(req.params.id);     if (!student) { 
      return res.status(404).json({ message: 'Student not found' }); 
    } 
    return res.status(200).json({ 
      message: 'Student deleted successfully' 
    }); 
  } catch (error) { 
    return handleError(res, error); 
  } 
}; 
 
module.exports = { 
  createStudent, getStudents, getStudentById,   updateStudent, deleteStudent 
}; 

