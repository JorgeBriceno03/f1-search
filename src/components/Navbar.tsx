import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="bg-f1-dark border-b-2 border-f1-red">

            <nav className="flex items-center justify-between
                            px-5 py-5 md:px-12">

                <Link to="/" className="text-f1-red text-2xl
                                        font-black italic">
                    F1 SEARCH
                </Link>

                <div className="hidden md:flex gap-8">

                    <Link to="/" className="hover:text-f1-red">
                        Inicio
                    </Link>

                    <Link to="/favorites" className="hover:text-f1-red">
                        Favoritos
                    </Link>

                    <Link to="/drivers" className="hover:text-f1-red">
                        Pilotos
                    </Link>

                    <Link to="/circuits" className="hover:text-f1-red">
                        Circuitos
                    </Link>

                </div>

                <button
                    type="button"
                    className="md:hidden text-2xl"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menú de navegación"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

            </nav>

            {menuOpen && (
                <div className="flex flex-col gap-5
                                px-5 pb-5 md:hidden">

                    <Link to="/" onClick={() => setMenuOpen(false)}>
                        Inicio
                    </Link>

                    <Link to="/favorites" onClick={() => setMenuOpen(false)}>
                        Favoritos
                    </Link>

                    <Link to="/drivers" onClick={() => setMenuOpen(false)}>
                        Pilotos
                    </Link>

                    <Link to="/circuits" onClick={() => setMenuOpen(false)}>
                        Circuitos
                    </Link>

                </div>
            )}

        </header>
    );
}

export default Navbar;