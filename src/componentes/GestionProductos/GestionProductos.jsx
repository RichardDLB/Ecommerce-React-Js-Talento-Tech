// src/componentes/Gestion/GestionProductos.jsx
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { collection, getDocs, deleteDoc, updateDoc, doc, addDoc } from "firebase/firestore";
import { FormularioProductos } from '../FormularioProductos/FormularioProductos';

// Importación del módulo CSS con la nueva nomenclatura
import styles from './GestionProductos.module.css';

const GestionProductos = () => {
    const [cargando, setCargando] = useState(false);
    const [productos, setProductos] = useState([]);

    const estadoInicialForm = {
        id: "",
        nombre: "",
        precio: 0,
        stock: 0,
        imagen: "",
        categoria: "",
        destacado: false,
        detalle: "",
    };

    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    const [imagenFile, setImagenFile] = useState(null);
    const [productoAEditar, setProductoAEditar] = useState(null);

    const manejarCambio = (evento) => {
        const { name, value, type, checked } = evento.target;
        setDatosForm({
            ...datosForm,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const manejarCambioImagen = (evento) => {
        setImagenFile(evento.target.files[0]);
    };

    const manejarEditar = (producto) => {
        setProductoAEditar(producto);
        setDatosForm(producto);
    };

    const modoEdicion = productoAEditar !== null;

    const manejarEnvio = async (evento) => {
        evento.preventDefault();
        const esEdicion = productoAEditar !== null;

        if (!imagenFile && !esEdicion) {
            alert("Por favor, selecciona una imagen para el producto.");
            return;
        }

        try {
            setCargando(true);
            let urlImagenFinal = datosForm.imagen;

            if (imagenFile) {
                console.log("Subiendo nueva imagen a Imgbb...");
                const apiKey = '749b450447c2696c0825b7dec23c46ff';
                const formData = new FormData();
                formData.append('image', imagenFile);

                const respuestaImgbb = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                    method: 'POST',
                    body: formData,
                });

                const datosImgbb = await respuestaImgbb.json();

                if (datosImgbb.success) {
                    urlImagenFinal = datosImgbb.data.url;
                    console.log("Imagen subida con éxito. URL:", urlImagenFinal);
                } else {
                    throw new Error('La subida de la imagen a Imgbb falló.');
                }
            }

            const productoCompleto = {
                id: Number(datosForm.id),
                nombre: datosForm.nombre,
                precio: Number(datosForm.precio),
                stock: Number(datosForm.stock),
                categoria: datosForm.categoria,
                destacado: datosForm.destacado,
                detalle: datosForm.detalle,
                imagen: urlImagenFinal
            };

            if (esEdicion) {
                console.log('Actualizando producto en Firebase...');
                const docRef = doc(db, "productos", productoAEditar.firebaseId);
                await updateDoc(docRef, productoCompleto);
                alert("¡Producto actualizado con éxito!");
            } else {
                console.log('Creando nuevo producto en Firebase...');
                const productosCollection = collection(db, "productos");
                await addDoc(productosCollection, productoCompleto);
                alert("¡Producto agregado con éxito!");
            }

            await cargarProductos();
            setDatosForm(estadoInicialForm);
            setImagenFile(null);
            setProductoAEditar(null);

        } catch (error) {
            console.error("Error en el proceso de envío:", error);
            alert("Hubo un error al procesar el envío. Por favor, intentá de nuevo.");
        } finally {
            setCargando(false);
        }
    };

    const cargarProductos = async () => {
        const productosRef = collection(db, "productos");
        const resp = await getDocs(productosRef);
        setProductos(
            resp.docs.map((doc) => ({ ...doc.data(), firebaseId: doc.id }))
        );
    };

    const manejarCancelar = () => {
        setDatosForm(estadoInicialForm);
        setImagenFile(null);
        setProductoAEditar(null);
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    const handleDelete = async (id) => {
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este producto?");
        if (confirmacion) {
            const docRef = doc(db, "productos", id);
            await deleteDoc(docRef);
            setProductos(productos.filter(prod => prod.firebaseId !== id));
            alert("Producto eliminado.");
        }
    };

    useEffect(() => {
        if (productoAEditar) {
            setDatosForm(productoAEditar);
        } else {
            setDatosForm(estadoInicialForm);
        }
    }, [productoAEditar]);

    return (
        <div className={styles.gestionContainer}>
            <h2>Gestión de Productos</h2>
            <hr />
            <FormularioProductos
                datosForm={datosForm}
                manejarCambio={manejarCambio}
                manejarEnvio={manejarEnvio}
                manejarCambioImagen={manejarCambioImagen}
                modoEdicion={modoEdicion}
                loading={cargando}
                manejarCancelar={manejarCancelar}
            />
            <hr />
            <h3>Lista de Productos</h3>

            {/* Grilla CSS Grid */}
            <div className={styles.productosGrid}>
                {productos.map((prod) => (
                    <div key={prod.firebaseId} className={styles.productoCard}>

                        {prod.imagen && (
                            <img
                                src={prod.imagen}
                                alt={prod.nombre}
                                className={styles.productoImagen}
                            />
                        )}

                        <div className={styles.productoInfo}>
                            <h4 className={styles.productoTitulo}>{prod.nombre}</h4>
                            <p className={styles.productoPrecio}>${prod.precio}</p>
                            <p className={styles.productoDetalles}>
                                Stock: {prod.stock} | Cat: {prod.categoria}
                            </p>
                        </div>

                        <div className={styles.productoAcciones}>
                            <button
                                className={`btn ${styles.btnEditar}`}
                                onClick={() => manejarEditar(prod)}
                            >
                                Editar
                            </button>
                            <button
                                className={`btn ${styles.btnEliminar}`}
                                onClick={() => handleDelete(prod.firebaseId)}
                            >
                                Eliminar
                            </button>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
};

export default GestionProductos;