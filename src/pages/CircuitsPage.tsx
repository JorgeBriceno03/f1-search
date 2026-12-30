import { useState, useMemo } from "react";

import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

import { useFetch } from "../hooks/useFetch";
import { getCircuits } from "../api/circuits-client";


export default function CircuitsPage() {

    const [search, setSearch] = useState("");

    const { data: circuits, loading, error } = useFetch(getCircuits);


    const filteredCircuits = useMemo(() => {

        return (circuits ?? []).filter(circuit =>
            circuit.name.toLowerCase().includes(
                search.toLowerCase().trim()
            )
        );

    }, [circuits, search]);


    if (loading) {

        return <Loading />;

    }

    if (error) {

        return <ErrorMessage message={error} />;

    }


    return (

        <main className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-3xl font-bold mb-6">
                Circuitos
            </h1>

            <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Buscar circuito..."
            />

            <p className="text-gray-400 my-5">
                {filteredCircuits.length} circuitos encontrados
            </p>

            {filteredCircuits.length === 0 ? (

                <p className="text-center text-gray-400 py-10">
                    No se encontraron circuitos.
                </p>

            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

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

            )}

        </main>

    );

}