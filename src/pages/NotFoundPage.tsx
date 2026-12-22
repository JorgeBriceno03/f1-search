import { Link } from "react-router-dom";

function NotFoundPage() {

    return (
        <section className="flex flex-col items-center
                            justify-center text-center
                            min-h-[60vh] p-5">

            <h1 className="text-7xl md:text-9xl
                           font-black text-f1-red">
                404
            </h1>

            <p className="text-xl mt-4">
                Página no encontrada
            </p>

            <Link to="/"
                  className="bg-f1-red px-6 py-3
                             rounded-md mt-6 font-bold
                             hover:bg-red-800 transition">

                Volver al inicio

            </Link>

        </section>
    );
}

export default NotFoundPage;