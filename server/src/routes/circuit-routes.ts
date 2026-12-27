import { Router } from "express";
import * as circuitController from "../controllers/circuit-controller";

const router = Router();

router.get("/", circuitController.getCircuits);

router.get("/:id", circuitController.getCircuitById);

export default router;