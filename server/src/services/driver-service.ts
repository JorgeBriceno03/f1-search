import type { Driver } from "../types/Driver";

import type {
    JolpicaDriver,
    JolpicaDriverResponse
} from "../types/JolpicaDriver";

import { getJolpica } from "../clients/jolpica-client";


const mapDriver = (driver: JolpicaDriver): Driver => {

    return {
        id: driver.driverId,
        name: `${driver.givenName} ${driver.familyName}`,
        nationality: driver.nationality,
        dateOfBirth: driver.dateOfBirth,
        number: driver.permanentNumber
    };

};


export const getDrivers = async (): Promise<Driver[]> => {

    const data = await getJolpica<JolpicaDriverResponse>(
        "/current/drivers/?limit=100"
    );

    return data.MRData.DriverTable.Drivers.map(mapDriver);

};


export const getDriverById = async (
    id: string
): Promise<Driver | undefined> => {

    const data = await getJolpica<JolpicaDriverResponse>(
        `/drivers/${encodeURIComponent(id)}/`
    );

    const driver = data.MRData.DriverTable.Drivers[0];

    if (!driver) {
        return undefined;
    }

    return mapDriver(driver);

};