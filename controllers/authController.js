
const bcrypt = require("bcryptjs");
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const asyncHandler = require("../utils/asyncHandler");

const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    // 1. Validate required fields
    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Name, email and password are required"
        });
    }

    // 2. Validate input types and lengths
    if (
        typeof name !== "string" ||
        name.trim().length < 3 ||
        name.trim().length > 100 ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        password.length < 8 ||
        password.length > 72
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid input. Password must be 8–72 characters."
        });
    }

    const cleanEmail = email.trim().toLowerCase();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (cleanEmail.length > 150 || !emailPattern.test(cleanEmail)) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid email"
        });
    }

    // 3. Check existing user
    const existingUser = await User.findUserByEmail(cleanEmail);

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: "Email already registered"
        });
    }

    // 4. Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // 5. Save user
    const newUser = await User.createUser(
        name.trim(),
        cleanEmail,
        passwordHash
    );

    // 6. Send response
    res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: newUser
    });
});


const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // 1. Validate input
    if (
        typeof email !== "string" ||
        !email.trim() ||
        typeof password !== "string" ||
        !password
    ) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required"
        });
    }

    // 2. Find user
    const user = await User.findUserByEmail(
        email.trim().toLowerCase()
    );

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    // 3. Compare password
    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!isPasswordCorrect) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    // 4. Generate JWT
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1h"
        }
    );

    // 5. Send response
    res.status(200).json({
        success: true,
        message: "Login successful",
        token
    });
});


module.exports = {
    registerUser,
    loginUser
};
