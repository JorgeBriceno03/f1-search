import type { Request, Response } from "express";

import * as driverService from "../services/driver-service.js";
import * as statsService from "../services/driver-stats-service.js";

import { AppError } from "../errors/app-error.js";


export const getDrivers = async (
    req: Request,
    res: Response
): Promise<void> => {

    const drivers = await driverService.getDrivers();

    res.status(200).json(drivers);

};


export const getDriverById = async (
    req: Request<{ id: string }>,
    res: Response
): Promise<void> => {

    const driver = await driverService.getDriverById(req.params.id);

    if (!driver) {

        throw new AppError("Piloto no encontrado", 404);

    }

    res.status(200).json(driver);

};


export const getSeasonStats = async (
    req: Request<{ id: string }>,
    res: Response
): Promise<void> => {

    const id = req.params.id;

    const driver = await driverService.getDriverById(id);

    if (!driver) {

        throw new AppError("Piloto no encontrado", 404);

    }

    const stats = await statsService.getSeasonStats(id);

    res.status(200).json(stats);

};


export const getDriverStats = async (
    req: Request<{ id: string }>,
    res: Response
): Promise<void> => {

    const id = req.params.id;

    const driver = await driverService.getDriverById(id);

    if (!driver) {

        throw new AppError("Piloto no encontrado", 404);

    }

    const stats = await statsService.getDriverStats(id);

    res.status(200).json(stats);

};

export const getCareerStats = async (
    req: Request,
    res: Response
): Promise<void> => {

    const id = String(req.params.id);

    const driver = await driverService.getDriverById(id);

    if (!driver) {

        throw new AppError("Piloto no encontrado", 404);

    }

    const stats = await statsService.getCareerStats(id);

    res.status(200).json(stats);

};