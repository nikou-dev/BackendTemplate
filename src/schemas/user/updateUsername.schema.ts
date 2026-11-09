import { z } from "zod";
import usernameSchema from "./username.schema";

const updateUsernameSchema = z.object({
  username: usernameSchema,
});

export default updateUsernameSchema;
