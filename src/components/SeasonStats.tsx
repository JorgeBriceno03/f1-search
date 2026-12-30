import StatCard from "./StatCard";

import type {
    SeasonStats as SeasonStatsType
} from "../types/DriverStats";


interface SeasonStatsProps {

    stats: SeasonStatsType;

}


function SeasonStats({ stats }: SeasonStatsProps) {

    return (

        <div className="space-y-4">

            <p className="text-gray-400">

                Temporada {stats.season}

            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                <StatCard
                    label="Posición"
                    value={stats.position ?? "N/D"}
                />

                <StatCard
                    label="Puntos"
                    value={stats.points}
                />

                <StatCard
                    label="Victorias"
                    value={stats.wins}
                />

                <StatCard
                    label="Podios"
                    value={stats.podiums}
                />

                <StatCard
                    label="Poles"
                    value={stats.poles ?? "N/D"}
                />

                <StatCard
                    label="Carreras"
                    value={stats.races}
                />

            </div>

        </div>

    );

}

export default SeasonStats;