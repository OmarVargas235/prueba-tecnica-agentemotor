import type { Request, Response } from "express";
import { InteractionService } from "../services/interaction.service";
import { createInteractionSchema } from "../schemas/interaction.schema";

const interactionService = new InteractionService();

export class InteractionController {
    createInteraction = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const body = createInteractionSchema.parse(req.body);
            const result = await interactionService.createInteraction(id as string, body.comment);

            return res.status(201).json(result);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return res.status(400).json({
                message,
            });
        }
    };

    getPolicyInteractions = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const result = await interactionService.getPolicyInteractions(id as string);
            return res.json(result);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return res.status(400).json({
                message,
            });
        }
    };
}
