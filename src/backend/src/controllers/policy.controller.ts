import type { Request, Response } from "express";
import { PolicyService } from "../services/policy.service";
import type { GetPoliciesFilters } from "../types/policy";
import { renewPolicySchema } from "../schemas/policy.schema";

const policyService = new PolicyService();

export class PolicyController {
    getPolicies = async (req: Request, res: Response) => {
        try {
            const filters = req.query;
            const result = await policyService.getPolicies(filters as GetPoliciesFilters);
            return res.json(result);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return res.status(400).json({
                message,
            });
        }
    };

    getPolicyById = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const result = await policyService.getPolicyById(id as string);
            return res.json(result);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return res.status(400).json({
                message,
            });
        }
    };

    renewPolicy = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const body = renewPolicySchema.parse(req.body);
            const result = await policyService.renewPolicy(id as string, body.expirationDate);
            return res.json(result);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return res.status(400).json({
                message,
            });
        }
    };
}
