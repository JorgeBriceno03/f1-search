import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {

    return (
        <div className="min-h-screen flex flex-col">

            <Navbar />

            <main className="flex-1 flex items-center
                             justify-center">

                <h1 className="text-4xl md:text-6xl
                               font-bold text-f1-red">
                    F1 Search
                </h1>

            </main>

            <Footer />

        </div>
    );
}

export default App;