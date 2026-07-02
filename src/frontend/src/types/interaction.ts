export interface Interaction {
    id: string;
    policyId: string;
    comment: string;
    createdAt: string;
}

export interface CreateInteractionRequest {
    comment: string;
}

export interface RenewPolicyRequest {
    expirationDate: string;
}
