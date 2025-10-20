export const success = (res, statusCode, message, count = 0, data) => {
  return res.status(statusCode).json({ success: true, message, count, data });
};

export const error = (res, statusCode, message) => {
  return res.status(statusCode).json({ success: false, message });
};
