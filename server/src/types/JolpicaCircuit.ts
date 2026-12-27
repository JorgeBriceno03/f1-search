export interface JolpicaCircuit {

    circuitId: string;
    circuitName: string;
    url: string;

    Location: {
        lat: string;
        long: string;
        locality: string;
        country: string;
    };

}

export interface JolpicaCircuitResponse {

    MRData: {
        CircuitTable: {
            Circuits: JolpicaCircuit[];
        };
    };

}