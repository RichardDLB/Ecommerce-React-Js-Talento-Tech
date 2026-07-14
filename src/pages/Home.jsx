import { ItemListContainer } from "../componentes/ItemListContainer/ItemListContainer";

function Home() {
    return (
        <div>
            <h1>Bienvenido a nuestra tienda</h1>
            <p>Explora nuestros productos destacados.</p>

            <ItemListContainer Mensaje="Productos Destacados" Destacados="true" />
        </div>
    );
}

export default Home;