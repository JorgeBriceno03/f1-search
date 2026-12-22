import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import FavoritesPage from "./pages/FavoritesPage";
import HomePage from "./pages/HomePage";
import DriversPage from "./pages/DriversPage";
import CircuitsPage from "./pages/CircuitsPage";
import DriverDetailPage from "./pages/DriverDetailPage";
import CircuitDetailPage from "./pages/CircuitDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {

    return (
        <div className="min-h-screen flex flex-col">

            <Navbar />

            <main className="flex-1">

                <Routes>

                    <Route path="/" element={<HomePage />} />

                    <Route path="/drivers"
                           element={<DriversPage />} />

                    <Route path="/favorites" element={<FavoritesPage />} />

                    <Route path="/drivers/:id"
                           element={<DriverDetailPage />} />

                    <Route path="/circuits"
                           element={<CircuitsPage />} />

                    <Route path="/circuits/:id"
                           element={<CircuitDetailPage />} />

                    <Route path="*"
                           element={<NotFoundPage />} />

                </Routes>

            </main>

            <Footer />

        </div>
    );
}

export default App;