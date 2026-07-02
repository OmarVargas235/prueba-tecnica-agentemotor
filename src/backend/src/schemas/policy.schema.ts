import { z } from "zod";

export const renewPolicySchema = z.object({
    expirationDate: z.string().pipe(z.iso.datetime()),
});

export type RenewPolicyInput = z.infer<typeof renewPolicySchema>;
