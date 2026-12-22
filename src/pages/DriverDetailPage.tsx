import { useParams } from "react-router-dom";

import { drivers } from "../data/drivers";
import { driverStats } from "../data/driverStats";

import DriverProfile from "../components/DriverProfile";
import SeasonStats from "../components/SeasonStats";
import CareerStats from "../components/CareerStats";
import NotFoundPage from "./NotFoundPage";

function DriverDetailPage() {

    const { id } = useParams();

    const driver = drivers.find(driver => driver.id === id);

    const stats = driverStats.find(stats => stats.driverId === id);

    if (!driver) {
        return <NotFoundPage />;
    }

    return (
        <section className="px-5 md:px-12 py-10">

            <DriverProfile driver={driver} />

            {stats ? (
                <>
                    <SeasonStats stats={stats.season} />
                    <CareerStats stats={stats.career} />
                </>
            ) : (
                <p className="text-gray-400 mt-10">
                    Estadísticas no disponibles.
                </p>
            )}

        </section>
    );
}

export default DriverDetailPage;