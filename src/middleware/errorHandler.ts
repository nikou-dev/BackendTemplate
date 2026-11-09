import type { ErrorRequestHandler } from "express";

// Handle & log errors
const errorHandler: ErrorRequestHandler = async (err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({
      error: "Invalid request body",
    });
  }

  switch (err.message) {
    case "TEST":
      return res.status(400).json({
        success: false,
        message: "Test",
      });
    default:
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
  }
};

export default errorHandler;
