import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDatabase } from "./config/database";
import driverRoutes from "./routes/driver-routes";
import circuitRoutes from "./routes/circuit-routes";

import { AppError } from "./errors/app-error";
import { errorMiddleware } from "./middlewares/error-middleware";


dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3000;


// Middlewares globales

app.use(cors());
app.use(express.json());


// Ruta principal

app.get("/", (req, res) => {

    res.json({
        message: "F1 Search API funcionando"
    });

});


// Rutas de la API

app.use("/api/drivers", driverRoutes);
app.use("/api/circuits", circuitRoutes);


// Gestión de rutas inexistentes

app.use((req, res, next) => {

    next(new AppError("Ruta no encontrada", 404));

});


// Middleware global de errores

app.use(errorMiddleware);


// Iniciar servidor

const startServer = async (): Promise<void> => {

    try {

        await connectDatabase();

        app.listen(PORT, () => {

            console.log(
                `Servidor ejecutándose en http://localhost:${PORT}`
            );

        });

    } catch (error) {

        console.error("Error al iniciar el servidor:", error);

        process.exit(1);

    }

};


if (!process.env.VERCEL) {

    startServer();

}
export default app;