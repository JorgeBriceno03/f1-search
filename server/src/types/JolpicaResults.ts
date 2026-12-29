export interface JolpicaResult {
    position: string;
    points: string;
    grid: string;
    status: string;
}

export interface JolpicaRace {
    season: string;
    round: string;
    raceName: string;
    Results: JolpicaResult[];
}

export interface JolpicaResultsResponse {

    MRData: {

        total: string;
        limit: string;
        offset: string;

        RaceTable: {
            Races: JolpicaRace[];
        };

    };

}