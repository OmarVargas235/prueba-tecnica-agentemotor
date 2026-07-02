import { Router } from "express";
import { PolicyController } from "../controllers/policy.controller";

const router = Router();
const controller = new PolicyController();

router.get("/", controller.getPolicies);
router.get("/:id", controller.getPolicyById);
router.patch("/:id/renewal", controller.renewPolicy);

// * GET /policies                  (check)
// * GET /policies/:id              (check)
// * PATCH /policies/:id/renewal    (check)

export default router;
