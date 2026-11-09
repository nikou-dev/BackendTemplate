import { z } from "zod";

import { usernameSchema } from "../user/username.schema";

const updateSchema = z.object({
  username: usernameSchema.optional(),
});

export default updateSchema;
