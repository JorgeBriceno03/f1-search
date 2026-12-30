export interface SeasonStats {

    season: number;
    position: number | null;
    points: number;
    wins: number;
    podiums: number;
    poles: number | null;
    races: number;

}

export interface CareerStats {

    championships: number;
    championshipYears: number[];
    wins: number;
    podiums: number;
    poles: number | null;
    points: number;
    races: number;

}

export interface DriverStats {

    driverId: string;
    season: SeasonStats;
    career: CareerStats;

}