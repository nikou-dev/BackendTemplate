import { z } from "zod";

const usernameSchema = z
  .string()
  .min(3, {
    message: "INVALID_USERNAME_LENGTH",
  })
  .max(20, {
    message: "INVALID_USERNAME_LENGTH",
  })
  .regex(/^[a-z0-9 ]+$/, {
    message: "INVALID_USERNAME_CHARACTERS",
  });

export default usernameSchema;
