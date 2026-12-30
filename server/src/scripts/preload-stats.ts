import { pool, connectDatabase } from "../config/database.js";

import { getDrivers } from "../services/driver-service.js";

import {
    getSeasonStats,
    getCareerStats
} from "../services/driver-stats-service.js";


const preloadStats = async (): Promise<void> => {

    await connectDatabase();

    const drivers = await getDrivers();

    let completed = 0;

    let failed = 0;


    console.log(`Pilotos encontrados: ${drivers.length}`);


    for (const driver of drivers) {

        console.log(
            `Procesando ${driver.name} (${completed + failed + 1}/${drivers.length})`
        );

        try {

            await getSeasonStats(driver.id);

            await getCareerStats(driver.id);

            completed++;

            console.log(`COMPLETADO: ${driver.name}`);

        } catch (error) {

            failed++;

            console.error(`ERROR: ${driver.name}`, error);

        }

    }


    console.log("Precarga finalizada");

    console.log(`Completados: ${completed}`);

    console.log(`Fallidos: ${failed}`);

    if (failed > 0) {

        process.exitCode = 1;

    }

};


preloadStats()
    .catch(error => {

        console.error("Error durante la precarga:", error);

        process.exitCode = 1;

    })
    .finally(async () => {

        await pool.end();

    });