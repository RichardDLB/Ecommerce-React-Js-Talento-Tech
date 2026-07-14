import { ItemListContainer } from "../componentes/ItemListContainer/ItemListContainer";


function Favoritos() {
    return (
        <div>
            <h1>Bienvenido a nuestra tienda</h1>
            <p>Explora tus productos favoritos.</p>
            <ItemListContainer Mensaje="Tus productos favoritos" Favoritos="true" />
        </div>
    );
}

export default Favoritos;