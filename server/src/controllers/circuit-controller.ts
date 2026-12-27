import type { Request, Response } from "express";

import * as circuitService from "../services/circuit-service";


export const getCircuits = async (
    req: Request,
    res: Response
) => {

    try {

        const circuits = await circuitService.getCircuits();

        res.status(200).json(circuits);

    } catch (error) {

        console.error(error);

        res.status(502).json({
            message: "Error al obtener los circuitos"
        });

    }

};


export const getCircuitById = async (
    req: Request<{ id: string }>,
    res: Response
) => {

    try {

        const id = req.params.id;

        const circuit = await circuitService.getCircuitById(id);

        if (!circuit) {

            res.status(404).json({
                message: "Circuito no encontrado"
            });

            return;

        }

        res.status(200).json(circuit);

    } catch (error) {

        console.error(error);

        res.status(502).json({
            message: "Error al obtener el circuito"
        });

    }

};