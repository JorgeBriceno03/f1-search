import { Router } from "express";
import * as driverController from "../controllers/driver-controller";

const router = Router();

router.get("/", driverController.getDrivers);

router.get("/:id", driverController.getDriverById);

export default router;