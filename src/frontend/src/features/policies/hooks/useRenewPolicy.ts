import { useMutation } from "@tanstack/react-query";

import { renewPolicy } from "../../../services/interaction.service";

export const useRenewPolicy = () => {
    return useMutation({
        mutationFn: ({ id, expirationDate }: { id: string; expirationDate: string }) =>
            renewPolicy(id, {
                expirationDate,
            }),
    });
};
