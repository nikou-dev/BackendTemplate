import { z } from "zod";

import tokenSchema from "./token.schema";
import emailSchema from "./email.schema";

const verifySchema = z.object({
  verificationToken: tokenSchema.optional(),
  email: emailSchema.optional(),
});

export default verifySchema;
