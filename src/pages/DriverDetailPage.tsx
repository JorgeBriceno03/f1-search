import { useParams } from "react-router-dom";

function CircuitDetailPage() {

    const { id } = useParams();

    return (
        <section className="p-5 md:p-12">

            <h1 className="text-3xl font-bold">
                Detalles del circuito
            </h1>

            <p>Identificador: {id}</p>

        </section>
    );
}

export default CircuitDetailPage;