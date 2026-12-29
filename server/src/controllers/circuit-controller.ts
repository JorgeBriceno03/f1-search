import type { Request, Response } from "express";

import * as circuitService from "../services/circuit-service.js";

import { AppError } from "../errors/app-error.js";


export const getCircuits = async (
    req: Request,
    res: Response
): Promise<void> => {

    const circuits = await circuitService.getCircuits();

    res.status(200).json(circuits);

};


export const getCircuitById = async (
    req: Request<{ id: string }>,
    res: Response
): Promise<void> => {

    const circuit = await circuitService.getCircuitById(req.params.id);

    if (!circuit) {

        throw new AppError("Circuito no encontrado", 404);

    }

    res.status(200).json(circuit);

};