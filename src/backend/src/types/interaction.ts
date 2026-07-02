export type Interaction = {
    id: string;
    policyId: string;
    comment: string;
    createdAt: string;
};

export type CreateInteractionInput = {
    policyId: string;
    comment: string;
};
