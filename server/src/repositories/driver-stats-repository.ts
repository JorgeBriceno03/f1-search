import { pool } from "../config/database.js";

import type {
    SeasonStats,
    CareerStats
} from "../types/DriverStats.js";


export const getSeasonStats = async (
    driverId: string,
    season: number
): Promise<SeasonStats | undefined> => {

    const result = await pool.query(

        `SELECT
            season,
            position,
            points::double precision AS points,
            wins,
            podiums,
            poles,
            races
        FROM driver_season_stats
        WHERE driver_id = $1
        AND season = $2
        AND updated_at >= NOW() - INTERVAL '15 minutes'`,

        [driverId, season]

    );

    return result.rows[0];

};


export const saveSeasonStats = async (
    driverId: string,
    stats: SeasonStats
): Promise<void> => {

    await pool.query(

        `INSERT INTO driver_season_stats (
            driver_id,
            season,
            position,
            points,
            wins,
            podiums,
            poles,
            races
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)

        ON CONFLICT (driver_id, season)
        DO UPDATE SET
            position = EXCLUDED.position,
            points = EXCLUDED.points,
            wins = EXCLUDED.wins,
            podiums = EXCLUDED.podiums,
            poles = EXCLUDED.poles,
            races = EXCLUDED.races,
            updated_at = NOW() - INTERVAL '24 hours'`,

        [
            driverId,
            stats.season,
            stats.position,
            stats.points,
            stats.wins,
            stats.podiums,
            stats.poles,
            stats.races
        ]

    );

};


export const getCareerStats = async (
    driverId: string
): Promise<CareerStats | undefined> => {

    const result = await pool.query(

        `SELECT
            championships,
            championship_years AS "championshipYears",
            wins,
            podiums,
            poles,
            points::double precision AS points,
            races
        FROM driver_career_stats
        WHERE driver_id = $1
        AND updated_at >= NOW() - INTERVAL '7 days'`,

        [driverId]

    );

    return result.rows[0];

};


export const saveCareerStats = async (
    driverId: string,
    stats: CareerStats
): Promise<void> => {

    await pool.query(

        `INSERT INTO driver_career_stats (
            driver_id,
            championships,
            championship_years,
            wins,
            podiums,
            poles,
            points,
            races
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)

        ON CONFLICT (driver_id)
        DO UPDATE SET
            championships = EXCLUDED.championships,
            championship_years = EXCLUDED.championship_years,
            wins = EXCLUDED.wins,
            podiums = EXCLUDED.podiums,
            poles = EXCLUDED.poles,
            points = EXCLUDED.points,
            races = EXCLUDED.races,
            updated_at = NOW()`,

        [
            driverId,
            stats.championships,
            stats.championshipYears,
            stats.wins,
            stats.podiums,
            stats.poles,
            stats.points,
            stats.races
        ]

    );

};