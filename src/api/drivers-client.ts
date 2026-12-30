import { apiFetch } from "./client";

import type { Driver } from "../types/Driver";

import type {
    SeasonStats,
    CareerStats
} from "../types/DriverStats";

export const getDrivers = (): Promise<Driver[]> => {

    return apiFetch<Driver[]>("/drivers");

};

export const getDriverById = (id: string): Promise<Driver> => {

    return apiFetch<Driver>(
        `/drivers/${encodeURIComponent(id)}`
    );

};

export const getSeasonStats = (id: string): Promise<SeasonStats> => {

    return apiFetch<SeasonStats>(
        `/drivers/${encodeURIComponent(id)}/stats/season`
    );

};

export const getCareerStats = (id: string): Promise<CareerStats> => {

    return apiFetch<CareerStats>(
        `/drivers/${encodeURIComponent(id)}/stats/career`
    );

};