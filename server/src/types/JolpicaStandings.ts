export interface JolpicaStanding {

    position: string;
    points: string;
    wins: string;

    Driver: {
        driverId: string;
    };

}

export interface JolpicaStandingList {
    season: string;
    round: string;
    DriverStandings: JolpicaStanding[];
}

export interface JolpicaStandingsResponse {
    MRData: {
        total: string;
        limit: string;
        offset: string;
        StandingsTable: {
            StandingsLists: JolpicaStandingList[];
        };
    };
}