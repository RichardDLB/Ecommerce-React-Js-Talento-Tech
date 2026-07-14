import React, { useState, useEffect } from 'react';
// Importaciones clave de Firebase
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { Item } from '../Item/Item';


const ProductosDB = () => {

    // Estado para guardar los productos que traigamos de la DB
    const [productos, setProductos] = useState([]);


    useEffect(() => {
        const prodDB = collection(db, "productos"); // Referencia a la colección "productos" en Firestore
        getDocs(prodDB).then((resp) => {
            setProductos(
                resp.docs.map((doc) => {
                    return { ...doc.data(), id: doc.id }
                })
            );
        })
    }, []); // El array vacío asegura que este efecto se ejecute solo una vez


    return (
        <div >
            <h2>Productos DB</h2>
            <div style={{
                display: 'flex',
                gap: '20px',
                flexWrap: 'wrap',
                justifyContent: 'center'
            }}>
                {productos.map((prod) => (
                    <Item
                        key={prod.id}
                        id={prod.id}
                        nombre={prod.nombre}
                        precio={prod.precio}
                        stock={prod.stock}
                        imagen={prod.imagen}
                        categoria={prod.categoria}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductosDB;