import { Interaction } from "./interaction";

export type PolicyStatus = "UPCOMING" | "EXPIRED_IN_WINDOW" | "EXPIRED_OUT_WINDOW";

type Customer = {
    id: string;
    name: string;
    phone: string;
};

export interface Policy {
    id: string;
    type: string;
    expirationDate: string;
    status: PolicyStatus;
    customer: Customer;
    lastInteraction: Pick<Interaction, "comment" | "createdAt">;
}

export interface Policies {
    name: string;
    expirationDate: string;
    lastInteraction: string;
    id: string;
    type: string;
    status: PolicyStatus;
}

export interface PolicyById {
    id: string;
    type: string;
    expirationDate: string;
    status: PolicyStatus;
    customer: Customer;
    lastInteraction: Interaction[];
}

export interface PolicyDetail {
    id: string;
    type: string;
    expirationDate: string;
    status: PolicyStatus;
    customer: Customer;
    interactions: Omit<Interaction, "policyId">[];
}

export type GetPoliciesFilters = {
    customer?: string | undefined;
    status?: "" | PolicyStatus;
};
