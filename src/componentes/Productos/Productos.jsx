import { useState, useEffect } from 'react';
import { Item } from '../Item/Item';

function Productos({ Mensaje, Destacados }) {

    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {

        fetch(`${import.meta.env.BASE_URL}data/productos.json`)
            .then((respuesta) => {

                if (!respuesta.ok) {
                    throw new Error('No se pudo cargar la información');
                }

                return respuesta.json();
            })
            .then((datos) => {
                setProductos(datos);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });

    }, []);

    if (cargando) {
        return <p>Cargando productos...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    const productosAmostrar = Destacados ? productos.filter(prod => prod.destacado) : productos;

    return (
        <div>

            <h1>{Mensaje}</h1>

            <div
                style={{
                    display: 'flex',
                    gap: '20px',
                    flexWrap: 'wrap',
                    justifyContent: 'center'
                }}
            >

                {productosAmostrar.map((producto) => (

                    <Item
                        key={producto.id}
                        id={producto.id}
                        nombre={producto.nombre}
                        precio={producto.precio}
                        stock={producto.stock}
                        imagen={producto.imagen}
                    />

                ))}

            </div>

        </div>
    );
}

export default Productos;