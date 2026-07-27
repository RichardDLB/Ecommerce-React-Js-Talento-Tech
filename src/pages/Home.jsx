import { ItemListContainer } from "../componentes/ItemListContainer/ItemListContainer";

function Home() {
    return (
        <div>
            <h1>Bienvenido a nuestra tienda</h1>
            <ItemListContainer Mensaje="Explora nuestros productos destacados." Destacados="true" />
        </div>
    );
}

export default Home;