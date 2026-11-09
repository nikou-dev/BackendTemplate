import rateLimit from "express-rate-limit";

// Verify account rate-limiter
export const verifyLimiter = rateLimit({
  windowMs: 60000, // 1 minute window
  max: 2, // requests per minute per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many verification requests, please try again later.",
  },
});

export default verifyLimiter;
