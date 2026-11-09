import rateLimit from "express-rate-limit";

// Forgot password rate-limiter
export const resetLimiter = rateLimit({
  windowMs: 60000, // 1 minute window
  max: 2, // requests per minute per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many password reset requests, please try again later.",
  },
});

export default resetLimiter;
