import type {
    MediaWikiResponse
} from "../types/MediaWikiResponse.js";

import { Cache } from "../utils/cache.js";

const imageCache = new Cache<string>();

const TTL = 24 * 60 * 60 * 1000;


export const getWikipediaImage = async (
    wikipediaUrl: string
): Promise<string | undefined> => {

    const cachedImage = imageCache.get(wikipediaUrl);

    if (cachedImage !== undefined) {

        console.log("IMAGE CACHE HIT:", wikipediaUrl);

        return cachedImage;

    }

    try {

        const url = new URL(wikipediaUrl);

        const title = decodeURIComponent(
            url.pathname.replace("/wiki/", "")
        );

        const params = new URLSearchParams({
            action: "query",
            titles: title,
            prop: "pageimages",
            piprop: "thumbnail",
            pithumbsize: "800",
            redirects: "1",
            format: "json"
        });

        const response = await fetch(
            `https://en.wikipedia.org/w/api.php?${params}`,
            {
                headers: {
                    "User-Agent": "F1Search/1.0.0 (https://github.com/JorgeBriceno03/f1-search)",
                    "Accept": "application/json"
                },
                signal: AbortSignal.timeout(5000)
            }
        );

        if (!response.ok) {
            return undefined;
        }

        const data = await response.json() as MediaWikiResponse;

        const pages = Object.values(data.query?.pages ?? {});

        const image = pages[0]?.thumbnail?.source;

        if (image) {

            imageCache.set(wikipediaUrl, image, TTL);

        }

        return image;

    } catch (error) {

        console.error("Error obteniendo imagen:", error);

        return undefined;

    }

};