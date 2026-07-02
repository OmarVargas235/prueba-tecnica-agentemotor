import { useQuery } from "@tanstack/react-query";

import { getInteractions } from "../../../services/interaction.service";

export const useInteractions = (policyId: string | null) => {
    return useQuery({
        queryKey: ["interactions", policyId],
        queryFn: () => getInteractions(policyId!),
        enabled: Boolean(policyId),
    });
};
