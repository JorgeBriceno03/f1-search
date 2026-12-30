import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";

interface CardProps {

    id: string;
    name: string;
    image?: string;
    path: string;
    type: "driver" | "circuit";

}

function Card({ id, name, image, path, type }: CardProps) {

    const defaultImage = type === "driver"
        ? "/img/default-driver.png"
        : "/img/default-race.png";

    return (

        <article className="relative">

            <Link
                to={path}
                className={`group relative block overflow-hidden
                    rounded-lg bg-f1-gray
                    ${type === "driver"
                        ? "aspect-[3/4]"
                        : "aspect-video"
                    }`}
            >

                <img
                    src={image || defaultImage}
                    alt={name}
                    onError={(event) => {

                        if (event.currentTarget.getAttribute("src") !== defaultImage) {

                            event.currentTarget.src = defaultImage;

                            event.currentTarget.classList.remove("-rotate-90");

                        }

                    }}
                    className={`w-full h-full
                        transition-transform duration-300
                        group-hover:scale-105
                        ${type === "driver"
                            ? "object-cover"
                            : "object-contain p-8"
                        }
                        ${type === "circuit" && image?.endsWith(".svg")
                            ? "-rotate-90"
                            : ""
                        }`}
                />

                <div className="absolute inset-0 flex
                    items-center justify-center bg-black/60
                    transition-opacity
                    [@media(hover:hover)]:opacity-0
                    group-hover:opacity-100
                    group-focus-visible:opacity-100">

                    <h2 className="text-xl font-bold text-center px-4">

                        {name}

                    </h2>

                </div>

            </Link>

            <div className="absolute top-3 right-3 z-10">

                <FavoriteButton id={id} type={type} />

            </div>

        </article>

    );

}

export default Card;