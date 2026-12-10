// const express = require('express');

// const app = express();
// const PORT = 3000;

// const studentRoutes = require('./routes/studentRoutes');

// app.use(express.json());

// app.get('/', (req, res) => {
//     res.send('Welcome to Student Management API');
// });

// // Student routes
// app.use('/api/students', studentRoutes);

// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });

const express = require('express');
require('dotenv').config();

const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const db = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const errorHandler = require('./middleware/errorHandler');
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false
});

app.use(limiter);


// General middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('Welcome to Student Management API');
});

//Authentication routes
app.use("/api/auth", authRoutes);

//Student routes
app.use('/api/students', studentRoutes);



// 404 middleware
app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});

// Error handler
app.use(errorHandler);

// Start server
const startServer = async () => {
    try {
        const connection = await db.getConnection();
        console.log('MySQL database connected successfully!');
        connection.release();

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    }
};

startServer();