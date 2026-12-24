import { useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";

import { FavoritesContext } from "./FavoritesContext";
import type { Favorite } from "../types/Favorite";

interface FavoritesProviderProps {
    children: ReactNode;
}

function FavoritesProvider({ children }: FavoritesProviderProps) {

    const [favorites, setFavorites] = useState<Favorite[]>(() => {

        try {

            const saved = localStorage.getItem("favorites");

            return saved ? JSON.parse(saved) : [];

        } catch {

            return [];

        }

    });

    useEffect(() => {

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );

    }, [favorites]);

    const toggleFavorite = useCallback((favorite: Favorite) => {

        setFavorites(previous => {

            const exists = previous.some(item =>
                item.id === favorite.id &&
                item.type === favorite.type
            );

            if (exists) {

                return previous.filter(item =>
                    !(item.id === favorite.id &&
                      item.type === favorite.type)
                );

            }

            return [...previous, favorite];

        });

    }, []);

    const isFavorite = (id: string, type: Favorite["type"]) => {

        return favorites.some(item =>
            item.id === id && item.type === type
        );

    };

    return (
        <FavoritesContext.Provider
            value={{ favorites, toggleFavorite, isFavorite }}>

            {children}

        </FavoritesContext.Provider>
    );
}

export default FavoritesProvider;