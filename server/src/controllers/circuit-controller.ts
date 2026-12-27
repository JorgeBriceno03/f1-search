import type { Request, Response } from "express";
import * as circuitService from "../services/circuit-service";

export const getCircuits = (req: Request, res: Response) => {

    const circuits = circuitService.getCircuits();

    res.status(200).json(circuits);

};

export const getCircuitById = (
    req: Request<{ id: string }>,
    res: Response
) => {

    const id = req.params.id;

    const circuit = circuitService.getCircuitById(id);

    if (!circuit) {
        res.status(404).json({
            message: "Circuito no encontrado"
        });

        return;
    }

    res.status(200).json(circuit);

};