export interface JolpicaDriver {
    driverId: string;
    permanentNumber?: string;
    givenName: string;
    familyName: string;
    dateOfBirth: string;
    nationality: string;
    url: string;
}

export interface JolpicaDriverResponse {
    MRData: {
        DriverTable: {
            Drivers: JolpicaDriver[];
        };
    };
}