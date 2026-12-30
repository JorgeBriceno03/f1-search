import { Link } from "react-router-dom";

import Hero from "../components/Hero";
import Card from "../components/Card";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

import { useFetch } from "../hooks/useFetch";

import { getDrivers } from "../api/drivers-client";
import { getCircuits } from "../api/circuits-client";


function HomePage() {

    const drivers = useFetch(getDrivers);

    const circuits = useFetch(getCircuits);


    return (

        <main>

            <Hero />

            <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">

                {/* Pilotos */}

                <section className="space-y-6">

                    <div className="flex items-center justify-between">

                        <h2 className="text-2xl font-bold">
                            Pilotos
                        </h2>

                        <Link
                            to="/drivers"
                            className="text-f1-red hover:underline"
                        >
                            Ver todos
                        </Link>

                    </div>


                    {drivers.loading && <Loading />}

                    {drivers.error && (
                        <ErrorMessage message={drivers.error} />
                    )}

                    {drivers.data && (

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">

                            {drivers.data.slice(0, 4).map(driver => (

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

                </section>


                {/* Circuitos */}

                <section className="space-y-6">

                    <div className="flex items-center justify-between">

                        <h2 className="text-2xl font-bold">
                            Circuitos
                        </h2>

                        <Link
                            to="/circuits"
                            className="text-f1-red hover:underline"
                        >
                            Ver todos
                        </Link>

                    </div>


                    {circuits.loading && <Loading />}

                    {circuits.error && (
                        <ErrorMessage message={circuits.error} />
                    )}

                    {circuits.data && (

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                            {circuits.data.slice(0, 3).map(circuit => (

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

                </section>

            </div>

        </main>

    );

}

export default HomePage;