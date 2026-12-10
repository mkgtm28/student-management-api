const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    if (err.code === "ER_DUP_ENTRY") {
        statusCode = 409;
        message = "Email already exists";
    }

    if (err.message === "Invalid sort column") {
        statusCode = 400;
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorHandler;