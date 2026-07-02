import type { PolicyStatus } from "../shared/utils/getPolicyStatus";

type Customer = {
    id: string;
    name: string;
    phone: string;
};

type LastInteraction = {
    comment: string | null;
    createdAt: string | null;
};

export interface Policy {
    id: string;
    type: string;
    expirationDate: string;
    customer_id: string;
    customer_name: string;
    customer_phone: string;
    comment: string;
    createdAt: string;
    interaction_id: string;
}

export type GetPoliciesFilters = {
    customer?: string;
    status?: string;
};

export type PolicyWithStatus = Omit<
    Policy,
    "customer_id" | "customer_name" | "customer_phone" | "comment" | "createdAt"
> & {
    status: PolicyStatus;
    customer: Customer;
    lastInteraction: LastInteraction;
};

export type PolicyById = Pick<Policy, "id" | "type" | "expirationDate"> & {
    status: PolicyStatus;
    customer: Customer;
    interactions: { id: string; comment: string; createdAt: string }[];
};
