import { getJolpica } from "../clients/jolpica-client.js";

import type { SeasonStats } from "../types/DriverStats.js";

import type {
    JolpicaStandingsResponse
} from "../types/JolpicaStandings.js";

import type {
    JolpicaResultsResponse
} from "../types/JolpicaResults.js";

import type {
    JolpicaQualifyingResponse
} from "../types/JolpicaQualifying.js";

import { getAllJolpicaPages } from "../clients/jolpica-client.js";

import type {
    CareerStats,
    DriverStats
} from "../types/DriverStats.js";

import type {
    JolpicaStandingList
} from "../types/JolpicaStandings.js";

import type {
    JolpicaRace
} from "../types/JolpicaResults.js";

import type {
    JolpicaQualifyingRace
} from "../types/JolpicaQualifying.js";

import type {
    JolpicaSeason,
    JolpicaSeasonsResponse
} from "../types/JolpicaSeasons.js";

import { Cache } from "../utils/cache.js"

import * as driverStatsRepository
    from "../repositories/driver-stats-repository.js";


const seasonCache = new Cache<SeasonStats>();

const careerCache = new Cache<CareerStats>();

const SEASON_TTL = 15 * 60 * 1000;

const CAREER_TTL = 60 * 60 * 1000;

const TTL = 15 * 60 * 1000;

const HISTORICAL_TTL = 7 * 24 * 60 * 60 * 1000;

const standingsCache = new Cache<JolpicaStandingList[]>();


const calculateSeasonStats = async (
    id: string
): Promise<SeasonStats> => {

    const driverId = encodeURIComponent(id);

    const [standingsData, resultsData, qualifyingData] =
        await Promise.all([

            getJolpica<JolpicaStandingsResponse>(
                `/current/drivers/${driverId}/driverstandings/`,
                TTL
            ),

            getJolpica<JolpicaResultsResponse>(
                `/current/drivers/${driverId}/results/?limit=100`,
                TTL
            ),

            getJolpica<JolpicaQualifyingResponse>(
                `/current/drivers/${driverId}/qualifying/?limit=100`,
                TTL
            )

        ]);


    const standingsList =
        standingsData.MRData.StandingsTable.StandingsLists[0];

    const standing = standingsList?.DriverStandings[0];

    const races = resultsData.MRData.RaceTable.Races;

    const qualifying =
        qualifyingData.MRData.RaceTable.Races;


    const results = races.flatMap(race => race.Results);

    const qualifyingResults = qualifying.flatMap(
        race => race.QualifyingResults
    );


    const podiums = results.filter(result =>
        Number(result.position) >= 1 &&
        Number(result.position) <= 3
    ).length;


    const poles = qualifyingResults.filter(result =>
        Number(result.position) === 1
    ).length;


    return {

        season: Number(
            standingsList?.season ??
            races[0]?.season ??
            new Date().getFullYear()
        ),

        position: standing
            ? Number(standing.position)
            : null,

        points: Number(standing?.points ?? 0),

        wins: Number(standing?.wins ?? 0),

        podiums: podiums,

        poles: qualifyingResults.length > 0
            ? poles
            : null,

        races: races.length

    };

};

const calculateCareerStats = async (
    id: string
): Promise<CareerStats> => {

    const driverId = encodeURIComponent(id);

    const seasons = await getAllJolpicaPages<
        JolpicaSeasonsResponse,
        JolpicaSeason
    >(
        `/drivers/${driverId}/seasons/`,
        data => data.MRData.SeasonTable.Seasons
    );

    const standings: JolpicaStandingList[] = [];

for (const season of seasons) {

    const seasonStandings = await getStandingsBySeason(
        season.season
    );

    for (const standing of seasonStandings) {

        const driverStanding = standing.DriverStandings.find(
            driver => driver.Driver.driverId === id
        );

        if (driverStanding) {

            standings.push({

                ...standing,

                DriverStandings: [driverStanding]

            });

        }

    }

}

    const races = await getAllJolpicaPages<
        JolpicaResultsResponse,
        JolpicaRace
    >(
        `/drivers/${driverId}/results/`,
        data => data.MRData.RaceTable.Races
    );

    const qualifying = await getAllJolpicaPages<
        JolpicaQualifyingResponse,
        JolpicaQualifyingRace
    >(
        `/drivers/${driverId}/qualifying/`,
        data => data.MRData.RaceTable.Races
    );


    const currentYear = new Date().getFullYear();

    const championshipYears = standings
        .filter(item =>
            Number(item.season) < currentYear &&
            Number(item.DriverStandings[0]?.position) === 1
        )
        .map(item => Number(item.season));


    const points = standings.reduce(
        (total, item) =>
            total + Number(item.DriverStandings[0]?.points ?? 0),
        0
    );


    const wins = standings.reduce(
        (total, item) =>
            total + Number(item.DriverStandings[0]?.wins ?? 0),
        0
    );


    const results = races.flatMap(
        race => race.Results
    );

    const podiums = results.filter(result =>
        Number(result.position) >= 1 &&
        Number(result.position) <= 3
    ).length;


    const qualifyingResults = qualifying.flatMap(
        race => race.QualifyingResults
    );

    const poles = qualifyingResults.filter(result =>
        Number(result.position) === 1
    ).length;


    return {

        championships: championshipYears.length,

        championshipYears: championshipYears,

        wins: wins,

        podiums: podiums,

        poles: qualifyingResults.length > 0
            ? poles
            : null,

        points: points,

        races: races.length

    };

};

export const getSeasonStats = async (
    id: string
): Promise<SeasonStats> => {

    return seasonCache.getOrFetch(

        id,

        async () => {

            const currentYear = new Date().getFullYear();

            const savedStats =
                await driverStatsRepository.getSeasonStats(
                    id,
                    currentYear
                );

            if (savedStats) {

                console.log("DATABASE HIT: season", id);

                return savedStats;

            }

            console.log("DATABASE MISS: season", id);

            const stats = await calculateSeasonStats(id);

            await driverStatsRepository.saveSeasonStats(
                id,
                stats
            );

            console.log("DATABASE SAVE: season", id);

            return stats;

        },

        SEASON_TTL

    );

};


export const getCareerStats = async (
    id: string
): Promise<CareerStats> => {

    return careerCache.getOrFetch(

        id,

        async () => {

            const savedStats =
                await driverStatsRepository.getCareerStats(id);

            if (savedStats) {

                console.log("DATABASE HIT: career", id);

                return savedStats;

            }

            console.log("DATABASE MISS: career", id);

            const stats = await calculateCareerStats(id);

            await driverStatsRepository.saveCareerStats(
                id,
                stats
            );

            console.log("DATABASE SAVE: career", id);

            return stats;

        },

        CAREER_TTL

    );

};

export const getDriverStats = async (
    id: string
): Promise<DriverStats> => {

    const season = await getSeasonStats(id);

    const career = await getCareerStats(id);

    return {

        driverId: id,

        season: season,

        career: career

    };

};

const getStandingsBySeason = async (
    season: string
): Promise<JolpicaStandingList[]> => {

    const currentYear = new Date().getFullYear();

    const ttl = Number(season) < currentYear
        ? HISTORICAL_TTL
        : SEASON_TTL;

    return standingsCache.getOrFetch(

        season,

        () => getAllJolpicaPages<
            JolpicaStandingsResponse,
            JolpicaStandingList
        >(
            `/${season}/driverstandings/`,
            data => data.MRData.StandingsTable.StandingsLists
        ),

        ttl

    );

};