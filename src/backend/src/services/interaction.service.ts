import { InteractionRepository } from "../repositories/interaction.repository";
import { PolicyRepository } from "../repositories/policy.repository";
import type { Interaction } from "../types/interaction";

export class InteractionService {
    private interactionRepository = new InteractionRepository();
    private policyRepository = new PolicyRepository();

    createInteraction = async (
        policyId: string,
        comment: string,
    ): Promise<Omit<Interaction, "createdAt">> => {
        const policy = await this.policyRepository.findById(policyId);
        if (!policy) {
            throw new Error("Policy not found");
        }
        const interaction = {
            id: crypto.randomUUID(),
            policyId,
            comment,
        };
        await this.interactionRepository.create(interaction);
        return interaction;
    };

    getPolicyInteractions = async (policyId: string): Promise<Interaction[]> => {
        const policy = await this.policyRepository.findById(policyId);
        if (!policy) {
            throw new Error("Policy not found");
        }
        const result = await this.interactionRepository.findByPolicyId(policyId);
        return result;
    };
}
