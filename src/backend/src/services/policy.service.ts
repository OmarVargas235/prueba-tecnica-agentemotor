import { PolicyRepository } from "../repositories/policy.repository";
import { InteractionRepository } from "../repositories/interaction.repository";
import { getPolicyStatus } from "../shared/utils/getPolicyStatus";
import { getPolicyPriority } from "../shared/utils/getPolicyPriority";
import type { GetPoliciesFilters, PolicyWithStatus, Policy, PolicyById } from "../types/policy";

export class PolicyService {
    private policyRepository = new PolicyRepository();
    private interactionRepository = new InteractionRepository();

    getPolicies = async (filters?: GetPoliciesFilters): Promise<PolicyWithStatus[]> => {
        const result = await this.policyRepository.findAll(filters);
        let policies = result.map((policy) => {
            const status = getPolicyStatus(policy.expirationDate);
            const { customer_id, customer_name, customer_phone, comment, createdAt, ...rest } =
                policy;
            return {
                ...rest,
                status,
                customer: {
                    id: customer_id,
                    name: customer_name,
                    phone: customer_phone,
                },
                lastInteraction: {
                    comment,
                    createdAt,
                },
            };
        });
        if (filters?.status) {
            policies = policies.filter((policy) => policy.status === filters.status);
        }
        return policies.sort((a, b) => {
            const statusDiff = getPolicyPriority(a.status) - getPolicyPriority(b.status);
            if (statusDiff !== 0) return statusDiff;
            const aTime = new Date(a.expirationDate).getTime();
            const bTime = new Date(b.expirationDate).getTime();
            if (a.status === "EXPIRED_OUT_WINDOW" && b.status === "EXPIRED_OUT_WINDOW") {
                return bTime - aTime;
            }
            return aTime - bTime;
        });
    };

    getPolicyById = async (id: string): Promise<PolicyById> => {
        const policy = await this.policyRepository.findById(id);
        if (!policy) {
            throw new Error("Policy not found");
        }
        const interactions = await this.interactionRepository.findByPolicyId(id);
        const { customer_id, customer_name, customer_phone, expirationDate, type } = policy;
        return {
            id: policy.id,
            expirationDate,
            type,
            status: getPolicyStatus(policy.expirationDate),
            customer: {
                id: customer_id,
                name: customer_name,
                phone: customer_phone,
            },
            interactions,
        };
    };

    renewPolicy = async (
        id: string,
        expirationDate: string,
    ): Promise<Pick<Policy, "id" | "expirationDate">> => {
        const policy = await this.policyRepository.findById(id);
        if (!policy) {
            throw new Error("Policy not found");
        }
        const renewalDate = new Date(expirationDate);
        if (Number.isNaN(renewalDate.getTime())) {
            throw new Error("Invalid expiration date");
        }
        if (renewalDate <= new Date()) {
            throw new Error("Expiration date must be in the future");
        }
        await this.policyRepository.updateExpirationDate(id, expirationDate);
        return { id, expirationDate };
    };
}
