import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool } = pg;


if (!process.env.DATABASE_URL) {

    throw new Error("DATABASE_URL no está configurada");

}


export const pool = new Pool({

    connectionString: process.env.DATABASE_URL,

    max: 5,

    idleTimeoutMillis: 30000,

    connectionTimeoutMillis: 10000

});


pool.on("error", error => {

    console.error("Error en PostgreSQL:", error);

});


export const connectDatabase = async (): Promise<void> => {

    await pool.query("SELECT 1");

    console.log("Conexión con PostgreSQL establecida");

};