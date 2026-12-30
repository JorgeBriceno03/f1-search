import { apiFetch } from "./client";

import type { Circuit } from "../types/Circuit";


export const getCircuits = (): Promise<Circuit[]> => {

    return apiFetch<Circuit[]>("/circuits");

};


export const getCircuitById = (
    id: string
): Promise<Circuit> => {

    return apiFetch<Circuit>(
        `/circuits/${encodeURIComponent(id)}`
    );

};