/**
 * Global error handler — catches all errors thrown in route handlers.
 * express-async-errors ensures async errors are forwarded here automatically.
 */
const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.path}:`, err.message);

  // Prisma known error codes
  if (err.code === "P2002") {
    return res.status(409).json({
      error: "A record with this value already exists.",
      field: err.meta?.target,
    });
  }

  if (err.code === "P2025") {
    return res.status(404).json({ error: "Record not found." });
  }

  // Multer file size error
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ error: "Image file too large. Maximum size is 5MB." });
  }

  // Multer file type error
  if (err.message === "Only image files are allowed") {
    return res.status(400).json({ error: err.message });
  }

  // JWT errors
  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(401).json({ error: "Invalid or expired token." });
  }

  // Generic server error
  const statusCode = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === "production"
      ? "An unexpected error occurred."
      : err.message;

  res.status(statusCode).json({ error: message });
};

module.exports = errorHandler;
