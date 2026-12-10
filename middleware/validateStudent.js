
const validateStudent = (req, res, next) => {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({
            success: false,
            message: "Invalid request body"
        });
    }

    const { name, age, course, email } = req.body;

    if (!name || age === undefined || age === null || !course || !email) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (
        typeof name !== 'string' ||
        name.trim().length < 3 ||
        name.trim().length > 100
    ) {
        return res.status(400).json({
            success: false,
            message: "Name must contain 3-100 characters"
        });
    }

    if (!Number.isInteger(Number(age)) || Number(age) <= 0) {
        return res.status(400).json({
            success: false,
            message: "Age must be a positive integer"
        });
    }

    if (
        typeof course !== 'string' ||
        course.trim().length === 0 ||
        course.trim().length > 100
    ) {
        return res.status(400).json({
            success: false,
            message: "Course must contain 1-100 characters"
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cleanEmail = typeof email === 'string' ? email.trim() : '';

    if (
        cleanEmail.length > 150 ||
        !emailPattern.test(cleanEmail)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid email"
        });
    }

    next();
};

module.exports = validateStudent;
