import { z } from "zod";

export const tokenSchema = z
  .string()
  .min(5, {
    message: "INVALID_TOKEN",
  })
  .max(100, {
    message: "INVALID_TOKEN",
  });

export default tokenSchema;
