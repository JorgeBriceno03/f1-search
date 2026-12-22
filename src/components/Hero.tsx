import { Link } from "react-router-dom";

function Hero() {

    return (
        <section className="relative min-h-[400px] md:min-h-[550px]
                    flex items-center bg-contain bg-no-repeat
                    bg-center md:bg-right bg-[#0c0c0e]"
                 style={{ backgroundImage: "url('/img/default-hero.png')" }}>

            <div className="absolute inset-0 bg-black/60
                md:bg-transparent
                md:bg-linear-to-r
                md:from-black
                md:via-black/30
                md:to-transparent" />

            <div className="relative z-10 px-5 md:px-12 max-w-3xl">

                <h1 className="text-4xl md:text-6xl font-black italic">
                    Explora el mundo de la
                    <span className="text-f1-red"> F1</span>
                </h1>

                <p className="text-gray-300 mt-5 text-lg">
                    Descubre los pilotos, circuitos y la historia
                    de la Fórmula 1.
                </p>

                <div className="flex flex-wrap gap-4 mt-8">

                    <Link to="/drivers"
                          className="bg-f1-red px-6 py-3 rounded-md
                                     font-bold hover:bg-red-800 transition">
                        Explorar pilotos
                    </Link>

                    <Link to="/circuits"
                          className="border border-white px-6 py-3
                                     rounded-md font-bold
                                     hover:bg-white hover:text-black transition">
                        Ver circuitos
                    </Link>

                </div>

            </div>

        </section>
    );
}

export default Hero;