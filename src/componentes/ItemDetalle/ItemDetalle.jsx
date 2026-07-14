import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { db } from '../../firebase/config';
// Dejamos las importaciones limpias de lo que realmente usas
import { collection, query, where, getDocs } from "firebase/firestore";

const ProductoDetalle = () => {

    const { id } = useParams();
    const [producto, setProducto] = useState(null);

    useEffect(() => {
        if (id) {
            const queryId = query(
                collection(db, "productos"),
                where("id", "==", Number(id))
            );

            getDocs(queryId)
                .then((resp) => {
                    if (!resp.empty) {
                        const docSnapshot = resp.docs[0];
                        setProducto({ ...docSnapshot.data(), id: docSnapshot.id });
                    } else {
                        console.log("No se encontró el producto");
                        setProducto({ noEncontrado: true });
                    }
                })
                .catch(error => console.log("Error al obtener el producto:", error));
        }
    }, [id]);

    if (!producto) {
        return <h2>Cargando detalle del producto...</h2>;
    }

    if (producto.noEncontrado) {
        return <h2>Producto no encontrado.</h2>;
    }

    // Función auxiliar segura para definir la ruta de la imagen
    const obtenerRutaImagen = () => {
        // Si no hay imagen en la base de datos, ponemos una por defecto o vacía
        if (!producto.imagen) return "";

        // Si es un link de Imgbb (empieza con http), lo usamos directo
        if (producto.imagen.startsWith('http')) {
            return producto.imagen;
        }

        // Si es una ruta local de tus carpetas viejas
        return `${import.meta.env.BASE_URL}${producto.imagen.replace(/^\//, '')}`;
    };

    return (
        <div>
            <h2>{producto.nombre}</h2>
            {producto.imagen ? (
                <img
                    src={obtenerRutaImagen()}
                    alt={producto.nombre}
                    style={{ maxWidth: '400px', borderRadius: '10px' }}
                />
            ) : (
                <p>Este producto no tiene imagen disponible</p>
            )}
            <h3>${producto.precio}</h3>
            <p>{producto.detalle}</p>
        </div>
    );
};

export default ProductoDetalle;