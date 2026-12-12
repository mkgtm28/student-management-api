const express = require('express');
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/authorizeRoles");
const studentController = require('../controllers/studentController');
const validateStudent = require('../middleware/validateStudent');

router.use(authMiddleware);

router.get('/search', studentController.searchStudents);
router.get('/filter', studentController.filterStudents);
router.get('/pagination', studentController.getStudentsPaginated);
router.get('/sort', studentController.sortStudents);

router.get('/', studentController.getAllStudents);
router.get('/:id', studentController.getStudentById);

router.post('/', validateStudent, studentController.addStudent);
router.put('/:id', validateStudent, studentController.updateStudent);
router.delete("/:id", authorizeRoles("admin"), studentController.deleteStudent );

module.exports = router;