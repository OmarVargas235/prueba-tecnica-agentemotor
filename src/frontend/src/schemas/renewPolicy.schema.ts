import { z } from "zod";

export const renewPolicySchema = z.object({
    expirationDate: z
        .string()
        .min(1, "La fecha es requerida")
        .refine(
            (value) => new Date(value) > new Date(),
            "Selecciona una fecha posterior a la actual",
        ),
});

export type RenewPolicyValues = z.infer<typeof renewPolicySchema>;
