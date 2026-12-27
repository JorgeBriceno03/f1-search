import type { Circuit } from "../types/Circuit";

import type {
    JolpicaCircuit,
    JolpicaCircuitResponse
} from "../types/JolpicaCircuit";

import { getJolpica } from "../clients/jolpica-client";


const mapCircuit = (circuit: JolpicaCircuit): Circuit => {

    return {
        id: circuit.circuitId,
        name: circuit.circuitName,
        country: circuit.Location.country,
        locality: circuit.Location.locality
    };

};


export const getCircuits = async (): Promise<Circuit[]> => {

    const data = await getJolpica<JolpicaCircuitResponse>(
        "/current/circuits/?limit=100"
    );

    return data.MRData.CircuitTable.Circuits.map(mapCircuit);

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