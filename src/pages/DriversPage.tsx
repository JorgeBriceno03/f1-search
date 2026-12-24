import { useState, useMemo } from "react";

import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import { drivers } from "../data/drivers";

function DriversPage() {

    const [search, setSearch] = useState("");

    const filteredDrivers = useMemo(() => {

        return drivers.filter(driver =>
            driver.name.toLowerCase()
                .includes(search.toLowerCase().trim())
        );

    }, [search]);

    return (
        <section className="px-5 md:px-12 py-10">

            <h1 className="text-3xl md:text-4xl font-bold mb-8">
                Pilotos
            </h1>

            <div className="max-w-md mb-6">

                <SearchBar
                    value={search}
                    onChange={setSearch}
                    placeholder="Buscar piloto..."
                />

            </div>

            <p className="text-gray-400 mb-5">
                {filteredDrivers.length} pilotos encontrados
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3
                            lg:grid-cols-4 xl:grid-cols-5 gap-4">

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

            {filteredDrivers.length === 0 && (
                <p className="text-center text-gray-400 py-16">
                    No se encontraron pilotos.
                </p>
            )}

        </section>
    );
}

export default DriversPage;