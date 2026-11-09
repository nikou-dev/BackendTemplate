import { z } from "zod";

const passwordSchema = z.string().min(8, {
  message: "INVALID_PASSWORD_LENGTH",
});

export default passwordSchema;
