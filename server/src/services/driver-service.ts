import type { Driver } from "../types/Driver";
import { getWikipediaImage } from "../clients/mediawiki-client";
import { Cache } from "../utils/cache";

const seasonCache = new Cache<SeasonStats>();

const careerCache = new Cache<CareerStats>();

const SEASON_TTL = 15 * 60 * 1000;

const CAREER_TTL = 60 * 60 * 1000;

import type {
    JolpicaDriver,
    JolpicaDriverResponse
} from "../types/JolpicaDriver";

import { getJolpica } from "../clients/jolpica-client";


const mapDriver = async (
    driver: JolpicaDriver
): Promise<Driver> => {

    const image = await getWikipediaImage(driver.url);

    return {
        id: driver.driverId,
        name: `${driver.givenName} ${driver.familyName}`,
        nationality: driver.nationality,
        dateOfBirth: driver.dateOfBirth,
        number: driver.permanentNumber,
        image: image
    };

};


export const getDrivers = async (): Promise<Driver[]> => {

    const data = await getJolpica<JolpicaDriverResponse>(
        "/current/drivers/?limit=100"
    );

    return Promise.all(
        data.MRData.DriverTable.Drivers.map(mapDriver)
    );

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