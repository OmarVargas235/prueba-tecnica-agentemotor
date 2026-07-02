import { z } from "zod";

export const createInteractionSchema = z.object({
    comment: z.string().min(1, "Comment is required"),
});

export type CreateInteractionInput = z.infer<typeof createInteractionSchema>;
