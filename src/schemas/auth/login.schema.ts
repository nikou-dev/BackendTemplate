import { z } from "zod";

import passwordSchema from "./password.schema";
import emailSchema from "./email.schema";

const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export default loginSchema;
