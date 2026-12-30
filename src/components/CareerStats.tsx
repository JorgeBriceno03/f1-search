import StatCard from "./StatCard";

import type {
    CareerStats as CareerStatsType
} from "../types/DriverStats";


interface CareerStatsProps {

    stats: CareerStatsType;

}


function CareerStats({ stats }: CareerStatsProps) {

    return (

        <div className="space-y-6">

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                <StatCard
                    label="Campeonatos"
                    value={stats.championships}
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
                    label="Puntos totales"
                    value={stats.points}
                />

                <StatCard
                    label="Carreras"
                    value={stats.races}
                />

            </div>

            {stats.championshipYears.length > 0 && (

                <div className="space-y-3">

                    <h3 className="text-xl font-bold">

                        Años de campeonato

                    </h3>

                    <div className="flex flex-wrap gap-3">

                        {stats.championshipYears.map(year => (

                            <span
                                key={year}
                                className="bg-f1-gray text-f1-red
                                    font-bold px-5 py-3 rounded-lg"
                            >

                                {year}

                            </span>

                        ))}

                    </div>

                </div>

            )}

        </div>

    );

}

export default CareerStats;