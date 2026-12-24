import type { Driver } from "../types/Driver";
import FavoriteButton from "./FavoriteButton";

interface DriverProfileProps {
    driver: Driver;
}

function DriverProfile({ driver }: DriverProfileProps) {

    return (
        <section className="flex flex-col md:flex-row
                            items-center gap-8">

            <img
                src={driver.image || "/img/default-driver.png"}
                alt={driver.name}
                className="w-full max-w-[280px] aspect-[3/4]
                           object-cover rounded-lg"
            />

            <div className="text-center md:text-left">

                <p className="text-5xl font-black
                              italic text-f1-red">
                    #{driver.number || "—"}
                </p>

                <h1 className="text-3xl md:text-5xl
                               font-bold mt-3">
                    {driver.name}
                </h1>

                <p className="text-gray-400 mt-5">
                    Nacionalidad: {driver.nationality}
                </p>

                <p className="text-gray-400 mt-2">
                    Fecha de nacimiento: {driver.dateOfBirth}
                </p>

                <div className="mt-5">
                    <FavoriteButton id={driver.id} type="driver" />
                </div>

            </div>

            

        </section>
    );
}

export default DriverProfile;