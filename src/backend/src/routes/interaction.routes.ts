import { Router } from "express";
import { InteractionController } from "../controllers/interaction.controller";

const router = Router();
const controller = new InteractionController();

router.get("/:id/interactions", controller.getPolicyInteractions);
router.post("/:id/interactions", controller.createInteraction);

// * GET /policies/:id/interactions
// * POST /policies/:id/interactions

export default router;
