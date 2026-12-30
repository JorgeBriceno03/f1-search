import { useParams } from "react-router-dom";
import { useCallback } from "react";

import { getCircuitById } from "../api/circuits-client";
import { useFetch } from "../hooks/useFetch";

import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import FavoriteButton from "../components/FavoriteButton";
import NotFoundPage from "./NotFoundPage";


function CircuitDetailPage() {

    const { id } = useParams();

    const fetchCircuit = useCallback(
        () => getCircuitById(id!),
        [id]
    );

    const {
        data: circuit,
        loading,
        error
    } = useFetch(fetchCircuit);


    if (loading) {

        return <Loading />;

    }


    if (error) {

        return <ErrorMessage message={error} />;

    }


    if (!circuit) {

        return <NotFoundPage />;

    }


    return (

        <main className="max-w-7xl mx-auto px-6 py-10">

            <div className="flex flex-col md:flex-row
                items-center gap-10">

                <div className="w-full md:w-1/2
                    aspect-video bg-f1-gray rounded-xl
                    overflow-hidden">

                    <img
                        src={circuit.image || "/img/default-race.png"}
                        alt={circuit.name}
                        className={`w-full h-full object-contain p-8
                            ${circuit.image?.endsWith(".svg")
                                ? "-rotate-90"
                                : ""
                            }`}
                        onError={(event) => {

                            if (event.currentTarget.getAttribute("src")
                                !== "/img/default-race.png") {

                                event.currentTarget.src =
                                    "/img/default-race.png";

                                event.currentTarget.classList.remove(
                                    "-rotate-90"
                                );

                            }

                        }}
                    />

                </div>

                <div className="flex-1 space-y-4">

                    <h1 className="text-4xl font-bold">

                        {circuit.name}

                    </h1>

                    <p className="text-gray-400">

                        País: {circuit.country}

                    </p>

                    <p className="text-gray-400">

                        Ciudad: {circuit.locality}

                    </p>

                    <FavoriteButton
                        id={circuit.id}
                        type="circuit"
                    />

                </div>

            </div>

        </main>

    );

}

export default CircuitDetailPage;