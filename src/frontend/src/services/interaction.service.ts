import { get, post, patch } from "../shared/api";
import type {
    RenewPolicyRequest,
    Interaction,
    CreateInteractionRequest,
} from "../types/interaction";

export const renewPolicy = async (id: string, payload: RenewPolicyRequest) => {
    return patch(`/policies/${id}/renewal`, payload);
};

export const getInteractions = async (policyId: string): Promise<Interaction[]> => {
    return get<Interaction[]>(`/policies/${policyId}/interactions`);
};

export const createInteraction = async (policyId: string, payload: CreateInteractionRequest) => {
    return post(`/policies/${policyId}/interactions`, payload);
};
