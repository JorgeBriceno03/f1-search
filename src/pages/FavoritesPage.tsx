import { useCallback } from "react";

import { useFavorites } from "../hooks/useFavorites";
import { useFetch } from "../hooks/useFetch";

import { getDriverById } from "../api/drivers-client";
import { getCircuitById } from "../api/circuits-client";

import type { Driver } from "../types/Driver";
import type { Circuit } from "../types/Circuit";

import Card from "../components/Card";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";


function FavoritesPage() {

    const { favorites } = useFavorites();


    const fetchFavorites = useCallback(async () => {

        const drivers: Driver[] = [];

        const circuits: Circuit[] = [];

        const results = await Promise.allSettled(

            favorites.map(async favorite => {

                if (favorite.type === "driver") {

                    const driver = await getDriverById(favorite.id);

                    drivers.push(driver);

                } else {

                    const circuit = await getCircuitById(favorite.id);

                    circuits.push(circuit);

                }

            })

        );

        const failed = results.filter(
            result => result.status === "rejected"
        ).length;

        return { drivers, circuits, failed };

    }, [favorites]);


    const { data, loading, error } = useFetch(fetchFavorites);


    if (favorites.length === 0) {

        return (

            <main className="max-w-7xl mx-auto px-6 py-10">

                <h1 className="text-4xl font-bold mb-6">
                    Mis favoritos
                </h1>

                <p className="text-gray-400">
                    Todavía no tienes favoritos.
                </p>

            </main>

        );

    }


    if (loading) return <Loading />;

    if (error) return <ErrorMessage message={error} />;


    return (

        <main className="max-w-7xl mx-auto px-6 py-10 space-y-12">

            <div className="space-y-2">

                <h1 className="text-4xl font-bold">
                    Mis favoritos
                </h1>

                <p className="text-gray-400">
                    {favorites.length} favoritos guardados
                </p>

            </div>


            {!!data?.failed && (

                <ErrorMessage
                    message="No se han podido cargar algunos favoritos."
                />

            )}


            {/* Pilotos favoritos */}

            <section className="space-y-6">

                <h2 className="text-2xl font-bold">
                    Pilotos favoritos
                </h2>

                {data?.drivers.length === 0 && (

                    <p className="text-gray-400">
                        No hay pilotos favoritos disponibles.
                    </p>

                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">

                    {data?.drivers.map(driver => (

                        <Card
                            key={driver.id}
                            id={driver.id}
                            name={driver.name}
                            image={driver.image}
                            path={`/drivers/${driver.id}`}
                            type="driver"
                        />

                    ))}

                </div>

            </section>


            {/* Circuitos favoritos */}

            <section className="space-y-6">

                <h2 className="text-2xl font-bold">
                    Circuitos favoritos
                </h2>

                {data?.circuits.length === 0 && (

                    <p className="text-gray-400">
                        No hay circuitos favoritos disponibles.
                    </p>

                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {data?.circuits.map(circuit => (

                        <Card
                            key={circuit.id}
                            id={circuit.id}
                            name={circuit.name}
                            image={circuit.image}
                            path={`/circuits/${circuit.id}`}
                            type="circuit"
                        />

                    ))}

                </div>

            </section>

        </main>

    );

}

export default FavoritesPage;