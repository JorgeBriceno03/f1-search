import { getJolpica } from "../clients/jolpica-client.js";

import type { Circuit } from "../types/Circuit.js";

import type {
    JolpicaCircuit,
    JolpicaCircuitResponse
} from "../types/JolpicaCircuit.js";


const mapCircuit = (circuit: JolpicaCircuit): Circuit => {

    return {

        id: circuit.circuitId,

        name: circuit.circuitName,

        country: circuit.Location.country,

        locality: circuit.Location.locality,

        image: `/img/circuits/${circuit.circuitId}.svg`

    };

};


export const getCircuits = async (): Promise<Circuit[]> => {

    const data = await getJolpica<JolpicaCircuitResponse>(
        "/current/circuits/?limit=100"
    );

    const circuits = data.MRData.CircuitTable.Circuits;

    return circuits.map(mapCircuit);

};


export const getCircuitById = async (
    id: string
): Promise<Circuit | undefined> => {

    const data = await getJolpica<JolpicaCircuitResponse>(
        `/circuits/${encodeURIComponent(id)}/`
    );

    const circuit = data.MRData.CircuitTable.Circuits[0];

    if (!circuit) {

        return undefined;

    }

    return mapCircuit(circuit);

};