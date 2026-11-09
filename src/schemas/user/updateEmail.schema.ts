import { z } from "zod";
import { emailSchema, passwordSchema } from "../auth";

export const updateEmailSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});
