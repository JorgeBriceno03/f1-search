import { Cache } from "../utils/cache.js";

const cache = new Cache<unknown>();

const TTL = 60 * 60 * 1000;


export const getJolpica = async <T>(
    endpoint: string
): Promise<T> => {

    const cachedData = cache.get(endpoint);

    if (cachedData !== undefined) {

        console.log("CACHE HIT:", endpoint);

        return cachedData as T;

    }

    console.log("CACHE MISS:", endpoint);

    const baseUrl = process.env.JOLPICA_API_URL
        || "https://api.jolpi.ca/ergast/f1";

    const response = await fetch(`${baseUrl}${endpoint}`, {
        headers: {
            "User-Agent": "F1Search/1.0.0",
            "Accept": "application/json"
        },
        signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {

        throw new Error(
            `Error en Jolpica: ${response.status}`
        );

    }

    const data = await response.json() as T;

    cache.set(endpoint, data, TTL);

    return data;

};