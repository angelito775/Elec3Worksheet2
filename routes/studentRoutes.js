const express = require('express'); const router = express.Router(); const { 
  createStudent, getStudents, getStudentById,   updateStudent, deleteStudent 
} = require('../controllers/studentController'); 
const validateStudent = require('../middleware/validateStudent'); 
 
router.param('id', (req, res, next, id) => {   if (!/^[a-fA-F0-9]{24}$/.test(id)) { 
    return res.status(400).json({ message: 'Invalid student ID' }); 
  }   next(); 
});  
router.get('/', getStudents); 
router.post('/', validateStudent, createStudent); 
router.get('/:id', getStudentById); 
router.put('/:id', validateStudent, updateStudent); 
router.delete('/:id', deleteStudent); 
 
module.exports = router; 
