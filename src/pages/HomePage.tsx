import Hero from "../components/Hero";
import Card from "../components/Card";
import { drivers } from "../data/drivers";
import { circuits } from "../data/circuits";
import { Link } from "react-router-dom";

function HomePage() {

    return (
        <>
            <Hero />

            <section className="px-5 md:px-12 py-10">

                <div className="flex items-center justify-between mb-5">

                    <h2 className="text-xl md:text-3xl font-bold">
                        Pilotos destacados
                    </h2>

                    <Link to="/drivers" className="text-f1-red">
                        Ver todos
                    </Link>

                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3
                                lg:grid-cols-4 gap-4">

                    {drivers.slice(0, 4).map(driver => (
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

            <section className="px-5 md:px-12 pb-10">

                <div className="flex items-center justify-between mb-5">

                    <h2 className="text-xl md:text-3xl font-bold">
                        Circuitos destacados
                    </h2>

                    <Link to="/circuits" className="text-f1-red">
                        Ver todos
                    </Link>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2
                                lg:grid-cols-3 gap-4">

                    {circuits.slice(0, 3).map(circuit => (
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
        </>
    );
}

export default HomePage;