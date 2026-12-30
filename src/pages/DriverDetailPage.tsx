import { useParams } from "react-router-dom";
import { useCallback } from "react";

import {
    getDriverById,
    getSeasonStats,
    getCareerStats
} from "../api/drivers-client";

import { useFetch } from "../hooks/useFetch";

import DriverProfile from "../components/DriverProfile";
import SeasonStats from "../components/SeasonStats";
import CareerStats from "../components/CareerStats";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import NotFoundPage from "./NotFoundPage";


function DriverDetailPage() {

    const { id } = useParams();


    const fetchDriver = useCallback(
        () => getDriverById(id!),
        [id]
    );

    const fetchSeason = useCallback(
        () => getSeasonStats(id!),
        [id]
    );

    const fetchCareer = useCallback(
        () => getCareerStats(id!),
        [id]
    );


    const driver = useFetch(fetchDriver);

    const season = useFetch(fetchSeason);

    const career = useFetch(fetchCareer);


    if (driver.loading) {

        return <Loading />;

    }


    if (driver.error) {

        return <ErrorMessage message={driver.error} />;

    }


    if (!driver.data) {

        return <NotFoundPage />;

    }


    return (

        <main className="max-w-7xl mx-auto px-6 py-10 space-y-12">

            <DriverProfile driver={driver.data} />


            <section className="space-y-6">

                <h2 className="text-2xl font-bold">

                    Temporada actual

                </h2>

                {season.loading && <Loading />}

                {season.error && (
                    <ErrorMessage message={season.error} />
                )}

                {season.data && (
                    <SeasonStats stats={season.data} />
                )}

            </section>


            <section className="space-y-6">

                <h2 className="text-2xl font-bold">

                    Estadísticas de carrera

                </h2>

                {career.loading && <Loading />}

                {career.error && (
                    <ErrorMessage message={career.error} />
                )}

                {career.data && (
                    <CareerStats stats={career.data} />
                )}

            </section>

        </main>

    );

}

export default DriverDetailPage;