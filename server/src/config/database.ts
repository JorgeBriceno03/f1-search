import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool, Client } = pg;

const connectionString = process.env.DATABASE_URL;


if (!connectionString) {

    throw new Error("DATABASE_URL no está configurada");

}


// Depuración temporal

const databaseUrl = new URL(connectionString);



console.log("DATABASE URL HOST:", databaseUrl.hostname);

console.log("VERCEL ENV:", process.env.VERCEL_ENV);

console.log("DATABASE DEBUG VERSION: 2");


// Pool de conexiones

export const pool = new Pool({

    connectionString,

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