import { z } from "zod";

import passwordSchema from "./password.schema";
import emailSchema from "./email.schema";
import tokenSchema from "./token.schema";

const resetSchema = z.object({
  email: emailSchema,
  token: tokenSchema.optional(),
  password: passwordSchema.optional(),
});

export default resetSchema;
