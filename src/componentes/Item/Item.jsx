import { useState } from 'react';
import { useCart } from '../../context/ContextCarrito.jsx'; // Importamos el hook useCart
import { Link } from 'react-router-dom';

export function Item({ id, nombre, precio, stock, imagen, categoria }) {

    // Creamos el objeto producto a partir de las props
    const producto = { id, nombre, precio, stock, imagen, categoria };
    // Traemos la función del contexto
    const [cantidad, setCantidad] = useState(1);
    // Obtenemos la cantidad YA existente en el carrito desde el contexto

    const [esFavorito, setEsFavorito] = useState(false);

    const incrementar = () => {
        if (cantidad < stock) {
            setCantidad(cantidad + 1);
        }
    };

    const decrementar = () => {
        if (cantidad > 1) {
            setCantidad(cantidad - 1);
        }
    };

    // Lógica del Carrito
    const { addToCart, getCantidadActual } = useCart();

    const cantidadActual = getCantidadActual(producto.id);

    const handleAddToCart = () => {
        addToCart(producto, cantidad);
        alert(`Agregaste ${cantidad} unidades de ${nombre} al carrito.`);
    };

    const marcarComoFavorito = () => {
        setEsFavorito(!esFavorito);
    };

    // 1. FUNCIÓN PARA CONTROLAR EL ORIGEN DE LA IMAGEN
    const obtenerRutaImagen = () => {
        if (!imagen) return ""; // Si no hay imagen, evita errores

        // Si empieza con http (Imgbb/Firebase), la usamos directo
        if (imagen.startsWith('http')) {
            return imagen;
        }

        // Si es una ruta local de la carpeta public (JSON viejo)
        return `${import.meta.env.BASE_URL}${imagen.replace(/^\//, '')}`;
    };

    console.log("Cantidad actual:", cantidadActual);
    let mensaje = null;

    if (cantidadActual > 0) {
        mensaje = (
            <p>En 🛒 {cantidadActual}</p>
        );
    }

    return (
        <div className="card-producto">
            <h3>{nombre}</h3>
            <p>Precio: ${precio}</p>
            <p>Categoría: {categoria}</p>
            <p>Stock disponible: {stock}</p>
            {/* 2. REEMPLAZO DE LA ETIQUETA IMAGEN USANDO LA FUNCIÓN PROTECTORA */}
            <div>
                {imagen ? (
                    <img
                        src={obtenerRutaImagen()}
                        alt={nombre}
                        style={{ width: "220px", height: "220px", objectFit: "cover", borderRadius: "20px" }}
                    />
                ) : (
                    <div style={{ width: "220px", height: "220px", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#eee", borderRadius: "20px" }}>
                        <span>Sin imagen</span>
                    </div>
                )}
            </div>
            <div>
                <span style={{ cursor: "pointer", margin: "5px" }} onClick={marcarComoFavorito}> {esFavorito ? '⭐' : '☆'} Favoritos </span>
                <Link to={`/productos/${id}`}>Ver Detalle</Link>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '10px 0' }}>
                <button onClick={decrementar}>-</button>
                <p style={{
                    margin: '0 15px', fontWeight: 'bold'
                }}>{cantidad}</p>
                <button onClick={incrementar}>+</button>
            </div>
            <button onClick={handleAddToCart}>
                {/* --- Esto es siempre de a uno --- */}
                Agregar {cantidad} al carrito
            </button>
            {mensaje}
        </div>
    );
}