import StatusCodes from "../constants/statusCodes.js";

export const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Not Found - ${req.originalUrl}`
  });
};

// export const errorHandler = (err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({
//     success: false,
//     message: err.message || 'Internal Server Error',
//   });
// };


export const errorHandler = (err, req, res, next) => {
  console.error('Unhandled Error:', err);

  const status = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
  const message = err.message || 'Internal Server Error';

  return res.status(status).json({
    success: false,
    message,
  });
}

