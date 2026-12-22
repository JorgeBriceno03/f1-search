import { Link } from "react-router-dom";

interface CardProps {
    name: string;
    image?: string;
    path: string;
    type: "driver" | "circuit";
}

function Card({ name, image, path, type }: CardProps) {

    const defaultImage = type === "driver"
        ? "/images/default-driver.png"
        : "/images/default-race.png";

    return (
        <Link to={path}
              aria-label={`Ver detalles de ${name}`}
              className={`group relative block overflow-hidden
                          rounded-lg bg-f1-gray
                          ${type === "driver"
                              ? "aspect-[3/4]"
                              : "aspect-video"}`}>

            <img
                src={image || defaultImage}
                alt={name}
                loading="lazy"
                onError={(event) => {
                    if (event.currentTarget.getAttribute("src") !== defaultImage) {
                        event.currentTarget.src = defaultImage;
                    }
                }}
                className="w-full h-full object-cover
                           transition-transform duration-300
                           group-hover:scale-105"
            />

            <div className="absolute inset-0 flex items-center
                            justify-center bg-black/60
                            transition-opacity duration-300
                            [@media(hover:hover)]:opacity-0
                            group-hover:opacity-100
                            group-focus-visible:opacity-100">

                <h2 className="text-white text-lg md:text-2xl
                               font-bold text-center px-3">
                    {name}
                </h2>

            </div>

        </Link>
    );
}

export default Card;