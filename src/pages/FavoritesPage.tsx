import { useFavorites } from "../hooks/useFavorites";

import { drivers } from "../data/drivers";
import { circuits } from "../data/circuits";

import Card from "../components/Card";

function FavoritesPage() {

    const { favorites, isFavorite } = useFavorites();

    const favoriteDrivers = drivers.filter(driver =>
        isFavorite(driver.id, "driver")
    );

    const favoriteCircuits = circuits.filter(circuit =>
        isFavorite(circuit.id, "circuit")
    );

    return (
        <section className="px-5 md:px-12 py-10">

            <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Mis favoritos
            </h1>

            <p className="text-gray-400 mb-8">
                {favorites.length} elementos guardados
            </p>

            <h2 className="text-2xl font-bold mb-5">
                Pilotos favoritos
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3
                            lg:grid-cols-4 xl:grid-cols-5 gap-4">

                {favoriteDrivers.map(driver => (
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

            {favoriteDrivers.length === 0 && (
                <p className="text-gray-400">
                    No tienes pilotos favoritos.
                </p>
            )}

            <h2 className="text-2xl font-bold mt-12 mb-5">
                Circuitos favoritos
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2
                            lg:grid-cols-3 gap-4">

                {favoriteCircuits.map(circuit => (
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

            {favoriteCircuits.length === 0 && (
                <p className="text-gray-400">
                    No tienes circuitos favoritos.
                </p>
            )}

        </section>
    );
}

export default FavoritesPage;