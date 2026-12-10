// const Student = require('../models/studentModel');

// // GET all students
// const getAllStudents = (req, res) => {
//     const students = Student.getAllStudents();

//     res.status(200).json({
//         success: true,
//         count: students.length,
//         data: students
//     });
// };

// // GET student by ID
// const getStudentById = (req, res) => {
//     const id = Number(req.params.id);

//     const student = Student.getStudentById(id);

//     if (!student) {
//         return res.status(404).json({
//             success: false,
//             message: "Student not found"
//         });
//     }

//     res.status(200).json({
//         success: true,
//         data: student
//     });
// };

// // POST new student
// const addStudent = (req, res) => {
//     const newStudent = {
//         id: Date.now(),
//         name: req.body.name.trim(),
//         age: Number(req.body.age),
//         course: req.body.course.trim(),
//         email: req.body.email
//     };

//     const student = Student.addStudent(newStudent);

//     res.status(201).json({
//         success: true,
//         message: "Student added successfully",
//         data: student
//     });
// };

// // PUT update student
// const updateStudent = (req, res) => {
//     const id = Number(req.params.id);

//     const updatedStudent = Student.updateStudent(id, {
//         name: req.body.name.trim(),
//         age: Number(req.body.age),
//         course: req.body.course.trim(),
//         email: req.body.email
//     });

//     if (!updatedStudent) {
//         return res.status(404).json({
//             success: false,
//             message: "Student not found"
//         });
//     }

//     res.status(200).json({
//         success: true,
//         message: "Student updated successfully",
//         data: updatedStudent
//     });
// };

// // DELETE student
// const deleteStudent = (req, res) => {
//     const id = Number(req.params.id);

//     const deletedStudent = Student.deleteStudent(id);

//     if (!deletedStudent) {
//         return res.status(404).json({
//             success: false,
//             message: "Student not found"
//         });
//     }

//     res.status(200).json({
//         success: true,
//         message: "Student deleted successfully",
//         data: deletedStudent
//     });
// };

// module.exports = {
//     getAllStudents,
//     getStudentById,
//     addStudent,
//     updateStudent,
//     deleteStudent
// };

const Student = require("../models/studentModel");

const asyncHandler = require('../utils/asyncHandler');

const getAllStudents = asyncHandler(async (req, res) => {
    const students = await Student.getAllStudents();

    res.status(200).json({
        success: true,
        count: students.length,
        data: students
    });
});

// GET student by ID
const getStudentById = asyncHandler(async (req, res) => {
  
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const student = await Student.getStudentById(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      data: student,
    });
});

const searchStudents = asyncHandler(async (req, res) => {
  
    const search = req.query.search || "";

    const students = await Student.searchStudents(search);

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  
});

const filterStudents = asyncHandler(async (req, res) => {
  
    const course = req.query.course;

    if (!course || !course.trim()) {
      return res.status(400).json({
        success: false,
        message: "Course is required",
      });
    }

    const students = await Student.filterStudents(course.trim());

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  
});

const getStudentsPaginated = asyncHandler(async (req, res) => {
  
    const page = req.query.page === undefined ? 1 : Number(req.query.page);

    const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid page or limit",
      });
    }

    const offset = (page - 1) * limit;

    const students = await Student.getStudentsPaginated(limit, offset);

    res.status(200).json({
      success: true,
      page,
      limit,
      count: students.length,
      data: students,
    });
  
});

const sortStudents = asyncHandler(async (req, res) => {

    const sortBy = req.query.sortBy || "name";
    const order = req.query.order || "asc";

    if (!["asc", "desc"].includes(order.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: "Order must be asc or desc",
      });
    }

    const students = await Student.sortStudents(sortBy, order.toLowerCase());

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
   
});

// POST new student
const addStudent = asyncHandler(async (req, res) => {
  
    const newStudent = {
      name: req.body.name.trim(),
      age: Number(req.body.age),
      course: req.body.course.trim(),
      email: req.body.email.trim(),
    };

    const student = await Student.addStudent(newStudent);

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      data: student,
    });
  
});

// PUT update student
const updateStudent = asyncHandler(async (req, res) => {
  
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const updatedData = {
      name: req.body.name.trim(),
      age: Number(req.body.age),
      course: req.body.course.trim(),
      email: req.body.email.trim(),
    };

    const student = await Student.updateStudent(id, updatedData);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: student,
    });
  
});

// DELETE student
const deleteStudent = asyncHandler(async (req, res) => {
  
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const student = await Student.deleteStudent(id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: student,
    });
  
});

module.exports = {
  getAllStudents,
  getStudentById,
  searchStudents,
  filterStudents,
  getStudentsPaginated,
  sortStudents,
  addStudent,
  updateStudent,
  deleteStudent,
};
