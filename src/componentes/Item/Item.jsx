import { useState } from 'react';
import { useCart } from '../../context/ContextCarrito.jsx';
import { Link } from 'react-router-dom';

// Importamos su propio módulo de estilos local
import styles from './Item.module.css';

export function Item({ id, nombre, precio, stock, imagen, categoria }) {

    const producto = { id, nombre, precio, stock, imagen, categoria };
    const [cantidad, setCantidad] = useState(1);
    const [esFavorito, setEsFavorito] = useState(false);

    const incrementar = () => {
        if (cantidad < stock) setCantidad(cantidad + 1);
    };

    const decrementar = () => {
        if (cantidad > 1) setCantidad(cantidad - 1);
    };

    const { addToCart, getCantidadActual } = useCart();
    const cantidadActual = getCantidadActual(producto.id);

    const handleAddToCart = () => {
        addToCart(producto, cantidad);
        alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`);
    };

    const marcarComoFavorito = () => {
        setEsFavorito(!esFavorito);
    };

    const obtenerRutaImagen = () => {
        if (!imagen) return "";
        if (imagen.startsWith('http')) return imagen;
        return `${import.meta.env.BASE_URL}${imagen.replace(/^\//, '')}`;
    };

    let mensaje = null;
    if (cantidadActual > 0) {
        mensaje = <p className={styles.detalles}>En 🛒 {cantidadActual}</p>;
    }

    return (
        <div className={styles.card}>

            {/* Imagen */}
            <div className={styles.imagenContenedor}>
                {imagen ? (
                    <img
                        src={obtenerRutaImagen()}
                        alt={nombre}
                        className={styles.imagen}
                    />
                ) : (
                    <span>Sin imagen</span>
                )}
            </div>

            {/* Información */}
            <div className={styles.info}>
                <h3 className={styles.titulo}>{nombre}</h3>
                <p className={styles.precio}>${precio}</p>
                <p className={styles.detalles}>Categoría: {categoria}</p>
                <p className={styles.detalles}>Stock disponible: {stock}</p>

                <div className={styles.favoritoLink}>
                    <span style={{ cursor: "pointer" }} onClick={marcarComoFavorito}>
                        {esFavorito ? '⭐' : '☆'} Favorito
                    </span>
                    <Link to={`/productos/${id}`} className={styles.linkDetalle}>
                        Ver Detalle
                    </Link>
                </div>
            </div>

            {/* Contador de unidades */}
            <div className={styles.contador}>
                <button onClick={decrementar} className="btn" style={{ padding: '2px 8px' }}>-</button>
                <p className={styles.contadorTexto}>{cantidad}</p>
                <button onClick={incrementar} className="btn" style={{ padding: '2px 8px' }}>+</button>
            </div>

            {/* Botón de acción */}
            <div>
                <button onClick={handleAddToCart} className={`btn ${styles.btnAgregar}`}>
                    Agregar {cantidad} al carrito
                </button>
            </div>

            {mensaje}
        </div>
    );
}