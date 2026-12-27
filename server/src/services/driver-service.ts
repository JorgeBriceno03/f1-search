import type { Driver } from "../types/Driver";

const drivers: Driver[] = [
    {
        id: "alonso",
        name: "Fernando Alonso",
        nationality: "Spanish",
        dateOfBirth: "1981-07-29",
        number: "14"
    },
    {
        id: "sainz",
        name: "Carlos Sainz",
        nationality: "Spanish",
        dateOfBirth: "1994-09-01",
        number: "55"
    }
];

export const getDrivers = () => {
    return drivers;
};

export const getDriverById = (id: string) => {
    return drivers.find(driver => driver.id === id);
};