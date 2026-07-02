import { get } from "../shared/api";
import type { Policy, PolicyDetail, GetPoliciesFilters } from "../types/policy";

const buildQueryParams = (filters?: GetPoliciesFilters) => {
    if (!filters) return "";
    const params = new URLSearchParams();
    if (filters.customer) {
        params.append("customer", filters.customer);
    }
    if (filters.status) {
        params.append("status", filters.status);
    }
    const query = params.toString();
    return query ? `?${query}` : "";
};

export const getPolicies = async (filters?: GetPoliciesFilters): Promise<Policy[]> => {
    const query = buildQueryParams(filters);
    return get<Policy[]>(`/policies${query}`);
};

export const getPolicyById = async (id: string): Promise<PolicyDetail> => {
    return get<PolicyDetail>(`/policies/${id}`);
};
