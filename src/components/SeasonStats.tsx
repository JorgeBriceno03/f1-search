import type { SeasonStats as SeasonStatsType } from "../types/DriverStats";
import StatCard from "./StatCard";

interface SeasonStatsProps {
    stats: SeasonStatsType;
}

function SeasonStats({ stats }: SeasonStatsProps) {

    return (
        <section className="mt-12">

            <h2 className="text-2xl md:text-3xl font-bold mb-6">
                Temporada {stats.season}
            </h2>

            <div className="grid grid-cols-2
                            sm:grid-cols-3 lg:grid-cols-6 gap-4">

                <StatCard label="Posición" value={stats.position} />
                <StatCard label="Puntos" value={stats.points} />
                <StatCard label="Victorias" value={stats.wins} />
                <StatCard label="Podios" value={stats.podiums} />
                <StatCard label="Poles" value={stats.poles} />
                <StatCard label="Carreras" value={stats.races} />

            </div>

        </section>
    );
}

export default SeasonStats;