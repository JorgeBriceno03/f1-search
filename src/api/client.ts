const API_URL = import.meta.env.VITE_API_URL
    || "http://localhost:3000/api";


export const apiFetch = async <T>(
    endpoint: string,
    options?: RequestInit
): Promise<T> => {

    const response = await fetch(
        `${API_URL}${endpoint}`,
        options
    );

    if (!response.ok) {

        const error = await response.json().catch(() => null);

        throw new Error(
            error?.message || `Error HTTP: ${response.status}`
        );

    }

    return await response.json() as T;

};