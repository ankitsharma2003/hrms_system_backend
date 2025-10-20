import rateLimit from "express-rate-limit";

export const createRateLimiter = ({ windowMs, max, message }) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      status: 429,
      error: message || "Too many requests, please try again later.",
    },
    keyGenerator: (req, res) => {
      return req.ip;
    },
    standardHeaders: true,  // RateLimit-* headers return honge
    legacyHeaders: false,   // X-RateLimit-* headers disable
  });
};

export const apiLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 400,
  message: "Too many requests on department APIs, please slow down.",
});


export const otpLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 3,
  message: "Too many OTP requests, please try again later.",
});
