import { apiFetch } from "./client";

import type { Driver } from "../types/Driver";


export const getDrivers = (): Promise<Driver[]> => {

    return apiFetch<Driver[]>("/drivers");

};


export const getDriverById = (
    id: string
): Promise<Driver> => {

    return apiFetch<Driver>(
        `/drivers/${encodeURIComponent(id)}`
    );

};