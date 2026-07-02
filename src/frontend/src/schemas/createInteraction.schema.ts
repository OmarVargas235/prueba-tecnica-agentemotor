import { z } from "zod";

export const createInteractionSchema = z.object({
    comment: z.string().min(1, "El comentario es obligatorio"),
});

export type CreateInteractionValues = z.infer<typeof createInteractionSchema>;
