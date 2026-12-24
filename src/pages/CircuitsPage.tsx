import { useState, useMemo } from "react";

import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import { circuits } from "../data/circuits";

function CircuitsPage() {

    const [search, setSearch] = useState("");

    const filteredCircuits = useMemo(() => {

        return circuits.filter(circuit =>
            circuit.name.toLowerCase()
                .includes(search.toLowerCase().trim())
        );

    }, [search]);

    return (
        <section className="px-5 md:px-12 py-10">

            <h1 className="text-3xl md:text-4xl font-bold mb-8">
                Circuitos
            </h1>

            <div className="max-w-md mb-6">

                <SearchBar
                    value={search}
                    onChange={setSearch}
                    placeholder="Buscar circuito..."
                />

            </div>

            <p className="text-gray-400 mb-5">
                {filteredCircuits.length} circuitos encontrados
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2
                            lg:grid-cols-3 xl:grid-cols-4 gap-4">

                {filteredCircuits.map(circuit => (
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

            {filteredCircuits.length === 0 && (
                <p className="text-center text-gray-400 py-16">
                    No se encontraron circuitos.
                </p>
            )}

        </section>
    );
}

export default CircuitsPage;