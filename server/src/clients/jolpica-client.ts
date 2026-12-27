export const getJolpica = async <T>(
    endpoint: string
): Promise<T> => {

    const baseUrl = process.env.JOLPICA_API_URL
        || "https://api.jolpi.ca/ergast/f1";

    const response = await fetch(`${baseUrl}${endpoint}`, {
    headers: {
        "User-Agent": "F1Search/1.0.0",
        "Accept": "application/json"
    }
    });

    if (!response.ok) {
        throw new Error(
            `Error en Jolpica: ${response.status}`
        );
    }

    return await response.json() as T;

};