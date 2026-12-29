import type {
    Request,
    Response,
    NextFunction
} from "express";

import { AppError } from "../errors/app-error.js";

export const errorMiddleware = (
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    if (res.headersSent) {

        next(error);
        return;

    }

    if (error instanceof AppError) {

        res.status(error.statusCode).json({
            message: error.message
        });

        return;

    }

    console.error(error);

    res.status(500).json({
        message: "Error interno del servidor"
    });

};