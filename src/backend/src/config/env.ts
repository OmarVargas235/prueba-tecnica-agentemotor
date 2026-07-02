import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
    PORT: z.coerce.number(),
    URL_FRONT: z.coerce.string(),
});

export const env = envSchema.parse(process.env);
