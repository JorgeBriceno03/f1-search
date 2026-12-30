import { useState, useMemo } from "react";

import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

import { useFetch } from "../hooks/useFetch";
import { getDrivers } from "../api/drivers-client";


export default function DriversPage() {

    const [search, setSearch] = useState("");

    const { data: drivers, loading, error } = useFetch(getDrivers);


    const filteredDrivers = useMemo(() => {

        return (drivers ?? []).filter(driver =>
            driver.name.toLowerCase().includes(
                search.toLowerCase().trim()
            )
        );

    }, [drivers, search]);


    if (loading) {

        return <Loading />;

    }

    if (error) {

        return <ErrorMessage message={error} />;

    }


    return (

        <main className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-3xl font-bold mb-6">
                Pilotos
            </h1>

            <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Buscar piloto..."
            />

            <p className="text-gray-400 my-5">
                {filteredDrivers.length} pilotos encontrados
            </p>

            {filteredDrivers.length === 0 ? (

                <p className="text-center text-gray-400 py-10">
                    No se encontraron pilotos.
                </p>

            ) : (

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">

                    {filteredDrivers.map(driver => (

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

            )}

        </main>

    );

}