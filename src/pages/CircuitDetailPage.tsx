import { useParams } from "react-router-dom";
import { circuits } from "../data/circuits";
import NotFoundPage from "./NotFoundPage";
import FavoriteButton from "../components/FavoriteButton";

function CircuitDetailPage() {

    const { id } = useParams();

    const circuit = circuits.find(circuit => circuit.id === id);

    if (!circuit) {
        return <NotFoundPage />;
    }

    return (
        <section className="px-5 md:px-12 py-10">

            <div className="flex flex-col lg:flex-row
                            items-center gap-8">

                <img
                    src={circuit.image || "/images/default-race.png"}
                    alt={circuit.name}
                    className="w-full lg:w-1/2
                               aspect-video object-cover rounded-lg"
                />

                <div>

                    <h1 className="text-3xl md:text-5xl font-bold">
                        {circuit.name}
                    </h1>

                    <p className="text-gray-400 mt-5">
                        País: {circuit.country}
                    </p>

                    <p className="text-gray-400 mt-2">
                        Localidad: {circuit.locality}
                    </p>

                    <div className="mt-5">
                        <FavoriteButton
                            id={circuit.id}
                            type="circuit"
                        />
                    </div>

                </div>

            </div>

        </section>
    );
}

export default CircuitDetailPage;