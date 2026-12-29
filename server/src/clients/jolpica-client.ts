import { Cache } from "../utils/cache.js";
import { waitForRateLimit } from "../utils/rate-limiter.js";

const cache = new Cache<unknown>();

const TTL = 60 * 60 * 1000;


export const getJolpica = async <T>(
    endpoint: string,
    ttl: number = 60 * 60 * 1000
): Promise<T> => {

    const cachedData = cache.get(endpoint);

    if (cachedData !== undefined) {

        console.log("CACHE HIT:", endpoint);

        return cachedData as T;

    }

    console.log("CACHE MISS:", endpoint);

    const baseUrl = process.env.JOLPICA_API_URL
        || "https://api.jolpi.ca/ergast/f1";

    const MAX_RETRIES = 3;

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {

        await waitForRateLimit();

        const response = await fetch(`${baseUrl}${endpoint}`, {
            headers: {
                "User-Agent": "F1Search/1.0.0",
                "Accept": "application/json"
            },
            signal: AbortSignal.timeout(10000)
        });

        if (response.status === 429 && attempt < MAX_RETRIES) {

            const retryAfter = Number(
                response.headers.get("Retry-After")
            ) || 0;

            const delay = Math.max(
                retryAfter * 1000,
                30000 * Math.pow(2, attempt)
            );

            console.warn(
                `RATE LIMIT: esperando ${delay / 1000} segundos`
            );

            await response.text();

            await new Promise<void>(resolve =>
                setTimeout(resolve, delay)
            );

            continue;

        }

        if (!response.ok) {

            const errorBody = await response.text();

            throw new Error(
                `Error en Jolpica: ${response.status} - ${errorBody}`
            );

        }

        const data = await response.json() as T;

        cache.set(endpoint, data, ttl);

        return data;

    }

    throw new Error("Se agotaron los reintentos de Jolpica");

};

interface PaginatedResponse {
    MRData: {
        total: string;
        limit: string;
        offset: string;
    };
}

export const getAllJolpicaPages = async <
    T extends PaginatedResponse,
    R
>(
    endpoint: string,
    extractData: (response: T) => R[]
): Promise<R[]> => {

    const results: R[] = [];

    const limit = 100;
    let offset = 0;
    let total = 0;

    do {

        const data = await getJolpica<T>(
            `${endpoint}?limit=${limit}&offset=${offset}`
        );

        results.push(...extractData(data));

        total = Number(data.MRData.total);

        const pageSize = Number(data.MRData.limit);

        if (!Number.isFinite(pageSize) || pageSize <= 0) {
            throw new Error("Paginación de Jolpica inválida");
        }

        offset += pageSize;

    } while (offset < total);

    return results;

};