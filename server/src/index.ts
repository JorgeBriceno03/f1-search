import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import driverRoutes from "./routes/driver-routes";
import circuitRoutes from "./routes/circuit-routes";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {

    res.json({
        message: "F1 Search API funcionando"
    });

});

app.use("/api/drivers", driverRoutes);
app.use("/api/circuits", circuitRoutes);

app.listen(PORT, () => {

    console.log(`Servidor ejecutándose en el puerto ${PORT}`);

});