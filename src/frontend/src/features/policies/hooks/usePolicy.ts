import { useQuery } from "@tanstack/react-query";

import { getPolicyById } from "../../../services/policy.service";

export const usePolicy = (policyId: string | null) => {
    return useQuery({
        queryKey: ["policy", policyId],
        queryFn: () => getPolicyById(policyId!),
        enabled: Boolean(policyId),
        retry: false,
    });
};
