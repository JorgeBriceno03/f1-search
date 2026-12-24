import { createContext } from "react";
import type { Favorite } from "../types/Favorite";

interface FavoritesContextType {

    favorites: Favorite[];

    toggleFavorite: (favorite: Favorite) => void;

    isFavorite: (id: string, type: Favorite["type"]) => boolean;

}

export const FavoritesContext =
    createContext<FavoritesContextType | undefined>(undefined);