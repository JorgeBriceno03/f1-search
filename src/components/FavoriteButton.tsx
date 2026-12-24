import { Heart } from "lucide-react";

import { useFavorites } from "../hooks/useFavorites";
import type { Favorite } from "../types/Favorite";

function FavoriteButton({ id, type }: Favorite) {

    const { toggleFavorite, isFavorite } = useFavorites();

    const active = isFavorite(id, type);

    return (
        <button
            type="button"
            onClick={() => toggleFavorite({ id, type })}
            aria-label={active
                ? "Eliminar de favoritos"
                : "Añadir a favoritos"}
            aria-pressed={active}
            className="bg-black/70 rounded-full p-3
                       cursor-pointer hover:scale-110 transition"
        >

            <Heart
                size={22}
                className={active
                    ? "fill-f1-red text-f1-red"
                    : "text-white"}
            />

        </button>
    );
}

export default FavoriteButton;