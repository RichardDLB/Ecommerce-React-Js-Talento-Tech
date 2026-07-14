import { useState, useEffect } from "react";
import { ItemList } from "../ItemList/ItemList";
import styles from "./ItemListContainer.module.css";
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';

export function ItemListContainer({ Mensaje, Destacados, }) {

    const [productos, setProductos] = useState([]);

    // useEffect(() => {

    //     fetch(`${import.meta.env.BASE_URL}data/productos.json`)
    //         .then((respuesta) => respuesta.json())
    //         .then((datos) => {
    //             setProducts(datos);
    //         });

    // }, []);

    useEffect(() => {
        const prodDB = collection(db, "productos"); // Referencia a la colección "productos" en Firestore
        getDocs(prodDB).then((resp) => {
            setProductos(
                resp.docs.map((doc) => {
                    return { ...doc.data() }
                })
            );
        })
    }, []);

    const productosAmostrar = Destacados ? productos.filter(prod => prod.destacado) : productos;

    return (
        <div className={styles.contenedor}>
            <h2 className={styles.subtitulo}>{Mensaje}</h2>

            <div className={styles.productos}>
                <ItemList productos={productosAmostrar} />
            </div>
        </div>
    );
}