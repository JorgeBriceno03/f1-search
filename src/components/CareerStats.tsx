import type { CareerStats as CareerStatsType } from "../types/DriverStats";
import StatCard from "./StatCard";

interface CareerStatsProps {
    stats: CareerStatsType;
}

function CareerStats({ stats }: CareerStatsProps) {

    return (
        <section className="mt-12">

            <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Resumen histórico
            </h2>

            <div className="grid grid-cols-2
                            sm:grid-cols-3 lg:grid-cols-6 gap-4">

                <StatCard label="Campeonatos" value={stats.championships} />
                <StatCard label="Victorias" value={stats.wins} />
                <StatCard label="Podios" value={stats.podiums} />
                <StatCard label="Poles" value={stats.poles} />
                <StatCard label="Puntos totales" value={stats.points} />
                <StatCard label="Grandes Premios" value={stats.races} />

            </div>

        </section>
    );
}

export default CareerStats;