module.exports = function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    error: statusCode === 500 ? "Internal Server Error" : error.message
  });
};
