import { useQuery } from "@tanstack/react-query";
import { getPolicies } from "../../../services/policy.service";
import { GetPoliciesFilters } from "../../../types/policy";

export const usePolicies = (filters?: GetPoliciesFilters) => {
    return useQuery({
        queryKey: ["policies", filters],
        queryFn: () => getPolicies(filters),
        retry: false,
    });
};
