export interface JolpicaQualifyingResult {
    position: string;
}

export interface JolpicaQualifyingRace {
    season: string;
    round: string;
    QualifyingResults: JolpicaQualifyingResult[];
}

export interface JolpicaQualifyingResponse {
    MRData: {
        total: string;
        limit: string;
        offset: string;
        RaceTable: {
            Races: JolpicaQualifyingRace[];
        };
    };
}