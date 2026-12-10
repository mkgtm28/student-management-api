
const db = require('../config/db');

// Get all students
const getAllStudents = async () => {
    const [rows] = await db.query(
        'SELECT * FROM students ORDER BY id ASC'
    );

    return rows;
};

// Get student by ID
const getStudentById = async (id) => {
    const [rows] = await db.query(
        'SELECT * FROM students WHERE id = ?',
        [id]
    );

    return rows[0];
};

const searchStudents = async (search) => {
    const [rows] = await db.query(
        `SELECT * FROM students
         WHERE name LIKE ? OR email LIKE ?
         ORDER BY id ASC`,
        [`%${search}%`, `%${search}%`]
    );

    return rows;
};

const filterStudents = async (course) => {
    const [rows] = await db.query(
        'SELECT * FROM students WHERE course = ? ORDER BY id ASC',
        [course]
    );

    return rows;
};

const getStudentsPaginated = async (limit, offset) => {
    const [rows] = await db.query(
        `SELECT * FROM students
         ORDER BY id ASC
         LIMIT ? OFFSET ?`,
        [limit, offset]
    );

    return rows;
};

const sortStudents = async (sortBy, order) => {
    const allowedColumns = ['name', 'age', 'id'];

    if (!allowedColumns.includes(sortBy)) {
        throw new Error('Invalid sort column');
    }

    const direction = order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

    const [rows] = await db.query(
        `SELECT * FROM students ORDER BY ${sortBy} ${direction}`
    );

    return rows;
};

// Add new student
const addStudent = async (student) => {
    const { name, age, course, email } = student;

    const [result] = await db.query(
        `INSERT INTO students (name, age, course, email)
         VALUES (?, ?, ?, ?)`,
        [name, age, course, email]
    );

    return getStudentById(result.insertId);
};

// Update student
const updateStudent = async (id, student) => {
    const { name, age, course, email } = student;

    const [result] = await db.query(
        `UPDATE students
         SET name = ?, age = ?, course = ?, email = ?
         WHERE id = ?`,
        [name, age, course, email, id]
    );

    if (result.affectedRows === 0) {
        return null;
    }

    return getStudentById(id);
};

// Delete student
const deleteStudent = async (id) => {
    const existingStudent = await getStudentById(id);

    if (!existingStudent) {
        return null;
    }

    await db.query(
        'DELETE FROM students WHERE id = ?',
        [id]
    );

    return existingStudent;
};

module.exports = {
    getAllStudents,
    getStudentById,
    searchStudents,
    filterStudents,
    getStudentsPaginated,
    sortStudents,
    addStudent,
    updateStudent,
    deleteStudent
};