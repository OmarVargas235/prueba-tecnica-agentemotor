import { useMutation } from "@tanstack/react-query";

import { createInteraction } from "../../../services/interaction.service";

export const useCreateInteraction = () => {
    return useMutation({
        mutationFn: ({ policyId, comment }: { policyId: string; comment: string }) =>
            createInteraction(policyId, { comment }),
    });
};
