import { useCart } from '../../context/ContextCarrito';
import React from 'react';
import { Link } from 'react-router-dom'; // Importamos Link para la navegación
import styles from "./Carrito.module.css";

const Carrito = () => {
    console.log("Carrito renderizado");
    // 2. Obtenemos el estado 'cart' y las funciones que necesitemos del contexto
    const { cart, clearCart, getCartTotal, removeItem } = useCart();
    console.log("Contenido del carrito:", cart);

    // Si el carrito está vacío, mostramos un mensaje y un botón para volver Continúa en la siguiente hoja.
    if (cart.length === 0) {
        return (
            <div>
                <h1>El carrito está vacío</h1>
                <p>Agregá productos para continuar la compra.</p>
                <Link to="/productos" className="btn">
                    Ver Productos
                </Link>
            </div>
        );
    }
    // Si hay productos, los mostramos con las opciones de finalizar y vaciar
    return (
        <div>
            <h1>Carrito de Compras</h1>
            {cart.map(item => (
                <div key={item.id} className="cart-item">
                    <h4>{item.nombre}</h4>
                    <p>Cantidad: {item.quantity}</p>
                    <p>Precio unitario: ${item.precio}</p>
                    <p>Subtotal: ${item.precio * item.quantity}</p>
                    <button
                        onClick={() => removeItem(item.id)}
                        className="btn"
                    >
                        Eliminar
                    </button>

                    <hr />
                </div>
            ))}
            <hr />
            <h3>Total a pagar: ${getCartTotal()}</h3>
            <div className={styles.accionesCarrito}>
                <button onClick={clearCart} className="btn">Vaciar Carrito</button>
                < Link to="/" onClick={() => alert("Gracias por comprar")} className="btn">
                    Finalizar Compra
                </Link>
            </div>
        </div >
    );
};

export default Carrito;