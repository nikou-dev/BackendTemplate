import { z } from "zod";

const emailSchema = z.email({
  message: "Invalid email address",
});

export default emailSchema;
