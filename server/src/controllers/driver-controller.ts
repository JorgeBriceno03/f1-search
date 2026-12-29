import type { Request, Response } from "express";
import * as statsService from "../services/driver-stats-service.js";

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

export const getSeasonStats = async (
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

        const stats = await statsService.getSeasonStats(id);

        res.status(200).json(stats);

    } catch (error) {

        console.error(error);

        res.status(502).json({
            message: "Error al obtener las estadísticas"
        });

    }

};

export const getDriverStats = async (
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

        const stats = await statsService.getDriverStats(id);

        res.status(200).json(stats);

    } catch (error) {

        console.error(error);

        res.status(502).json({
            message: "Error al obtener las estadísticas"
        });

    }

};