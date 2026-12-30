import { Router } from "express";
import * as driverController from "../controllers/driver-controller";

const router = Router();

router.get("/", driverController.getDrivers);

router.get("/:id", driverController.getDriverById);

router.get("/:id/stats/season", driverController.getSeasonStats);

router.get("/:id/stats", driverController.getDriverStats);

router.get(
    "/:id/stats/career",
    driverController.getCareerStats
);

export default router;