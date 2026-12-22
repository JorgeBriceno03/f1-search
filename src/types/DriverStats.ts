export interface SeasonStats {
    season: number;
    position: number;
    points: number;
    wins: number;
    podiums: number;
    poles: number;
    races: number;
}

export interface CareerStats {
    championships: number;
    wins: number;
    podiums: number;
    poles: number;
    points: number;
    races: number;
}

export interface DriverStats {
    driverId: string;
    season: SeasonStats;
    career: CareerStats;
}