import type { Circuit } from "../types/Circuit";

const circuits: Circuit[] = [
    {
        id: "monaco",
        name: "Circuit de Monaco",
        country: "Monaco",
        locality: "Monte Carlo"
    },
    {
        id: "monza",
        name: "Autodromo Nazionale di Monza",
        country: "Italy",
        locality: "Monza"
    },
    {
        id: "spa",
        name: "Circuit de Spa-Francorchamps",
        country: "Belgium",
        locality: "Spa"
    }
];

export const getCircuits = () => {
    return circuits;
};

export const getCircuitById = (id: string) => {
    return circuits.find(circuit => circuit.id === id);
};