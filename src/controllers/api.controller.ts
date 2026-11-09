import type { RequestHandler } from "express";

export const Status: RequestHandler = async (req, res) => {
  return res.status(200).json({
    version: "v1.0.0",
  });
};

export default {
  Status,
};
