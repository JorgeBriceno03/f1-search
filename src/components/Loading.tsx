import { LoaderCircle } from "lucide-react";


export default function Loading() {

    return (

        <div className="flex flex-col items-center justify-center gap-4 py-16">

            <LoaderCircle
                size={40}
                className="animate-spin text-f1-red"
            />

            <p className="text-gray-400">
                Cargando información...
            </p>

        </div>

    );

}