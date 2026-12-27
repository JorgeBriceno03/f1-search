import type { Request, Response } from "express";
import * as driverService from "../services/driver-service";

export const getDrivers = (req: Request, res: Response) => {

    const drivers = driverService.getDrivers();

    res.status(200).json(drivers);

};

export const getDriverById = (
    req: Request<{ id: string }>,
    res: Response
) => {

    const id = req.params.id;

    const driver = driverService.getDriverById(id);

    if (!driver) {
        res.status(404).json({
            message: "Piloto no encontrado"
        });

        return;
    }

    res.status(200).json(driver);

};