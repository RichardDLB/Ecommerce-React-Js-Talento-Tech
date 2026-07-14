// src/context/ContextCarrito.jsx
import React, { useState, useContext, createContext } from 'react';
export const ContextCarrito = createContext();
export const useCart = () => {
    const context = useContext(ContextCarrito);
    if (!context) {
        throw new Error('useCart debe ser usado dentro de un CartProvider');
    }
    return context;
};
export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([]);

    const addToCart = (product, quantity) => {
        console.log("Agregando:", product, quantity);

        const itemInCart = cart.find(item => item.id === product.id);

        if (itemInCart) {
            const updatedCart = cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            );
            setCart(updatedCart);
        } else {
            setCart(prevCart => [...prevCart, { ...product, quantity }]);
        }
    };

    // NUEVA FUNCIÓN: Eliminar un producto del carrito
    const removeItem = (productId) => {
        const updatedCart = cart.filter(item => item.id !== productId);
        setCart(updatedCart);
    };
    // NUEVA FUNCIÓN: Verificar si un producto ya está en el carrito
    const isInCart = (productId) => {
        return cart.some(item => item.id === productId);
    };

    // NUEVA FUNCIÓN: Obtener la cantidad de un item específico
    const getCantidadActual = (productId) => {
        const item = cart.find(item => item.id === productId);
        return item ? item.quantity : 0;
    };

    const clearCart = () => {
        setCart([]);
    };
    const getCartQuantity = () => {
        return cart.reduce((acc, item) => acc + item.quantity, 0);
    };
    const getCartTotal = () => {
        return cart.reduce((acc, item) => acc + item.precio * item.quantity,
            0);
    };
    return (
        <ContextCarrito.Provider value={{
            cart, getCantidadActual, addToCart, clearCart,
            getCartQuantity, getCartTotal, removeItem, isInCart
        }}>
            {children}
        </ContextCarrito.Provider>
    );
};