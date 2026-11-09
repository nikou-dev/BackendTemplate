import { z } from "zod";

import passwordSchema from "./password.schema";
import emailSchema from "./email.schema";

const registerSchema = z
  .object({
    email: emailSchema,
    password: passwordSchema,
    confirm_password: passwordSchema,
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "PASSWORDS_NO_MATCH",
    path: ["confirmPassword"],
  });

export default registerSchema;
