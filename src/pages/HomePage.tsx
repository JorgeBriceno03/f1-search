import Hero from "../components/Hero";
import Card from "../components/Card";

function HomePage() {

    return (
        <>
            <Hero />

            <section className="px-5 md:px-12 py-10">

                <h2 className="text-2xl font-bold mb-5">
                    Pilotos destacados
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3
                                lg:grid-cols-4 gap-4">

                    <Card
                        name="Fernando Alonso"
                        path="/drivers/alonso"
                        type="driver"
                    />

                    <Card
                        name="Max Verstappen"
                        path="/drivers/max_verstappen"
                        type="driver"
                    />

                    <Card
                        name="Charles Leclerc"
                        path="/drivers/leclerc"
                        type="driver"
                    />

                    <Card
                        name="Carlos Sainz"
                        path="/drivers/sainz"
                        type="driver"
                    />

                </div>

            </section>

            <section className="px-5 md:px-12 pb-10">

                <h2 className="text-2xl font-bold mb-5">
                    Circuitos destacados
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2
                                lg:grid-cols-3 gap-4">

                    <Card
                        name="Mónaco"
                        path="/circuits/monaco"
                        type="circuit"
                    />

                    <Card
                        name="Monza"
                        path="/circuits/monza"
                        type="circuit"
                    />

                    <Card
                        name="Spa-Francorchamps"
                        path="/circuits/spa"
                        type="circuit"
                    />

                </div>

            </section>
        </>
    );
}

export default HomePage;