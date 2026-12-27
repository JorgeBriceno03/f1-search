import type { Request, Response } from "express";

import * as driverService from "../services/driver-service";


export const getDrivers = async (
    req: Request,
    res: Response
) => {

    try {

        const drivers = await driverService.getDrivers();

        res.status(200).json(drivers);

    } catch (error) {

        console.error(error);

        res.status(502).json({
            message: "Error al obtener los pilotos"
        });

    }

};


export const getDriverById = async (
    req: Request<{ id: string }>,
    res: Response
) => {

    try {

        const id = req.params.id;

        const driver = await driverService.getDriverById(id);

        if (!driver) {

            res.status(404).json({
                message: "Piloto no encontrado"
            });

            return;

        }

        res.status(200).json(driver);

    } catch (error) {

        console.error(error);

        res.status(502).json({
            message: "Error al obtener el piloto"
        });

    }

};