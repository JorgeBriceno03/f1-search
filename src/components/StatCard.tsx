interface StatCardProps {
    label: string;
    value: number | string;
}

function StatCard({ label, value }: StatCardProps) {

    return (
        <div className="bg-f1-gray rounded-lg p-5
                        text-center border border-transparent
                        hover:border-f1-red transition-colors">

            <p className="text-2xl md:text-4xl
                          font-bold text-f1-red">
                {value}
            </p>

            <p className="text-gray-400 text-sm mt-2">
                {label}
            </p>

        </div>
    );
}

export default StatCard;