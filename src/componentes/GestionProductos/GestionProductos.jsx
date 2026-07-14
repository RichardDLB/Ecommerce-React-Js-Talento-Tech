// src/componentes/Gestion/Gestion.jsx
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { collection, getDocs, deleteDoc, updateDoc, doc, addDoc } from "firebase/firestore";
import { FormularioProductos } from '../FormularioProductos/FormularioProductos';


const Gestion = () => {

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

        // Manejo especial si tienes un checkbox para "destacado"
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
    }

    const modoEdicion = productoAEditar !== null;

    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        // 1. Usamos directamente 'productoAEditar' para saber con certeza si estamos editando
        const esEdicion = productoAEditar !== null;

        // VALIDACIÓN LOGICA CORRECTA
        if (!imagenFile && !esEdicion) {
            alert("Por favor, selecciona una imagen para el producto.");
            return;
        }

        try {
            setCargando(true);
            let urlImagenFinal = datosForm.imagen; // Mantiene la URL existente si estamos editando

            // 2. SUBIDA CONDICIONAL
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

            // 3. PREPARAR EL OBJETO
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

            // 4. DETERMINAR ACCIÓN USANDO LA VARIABLE LOCAL FIABLE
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

            // 5. LIMPIEZA TOTAL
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
        const productosRef = collection(db, "productos"); // Ajustar "productos" al nombre de tu colección
        const resp = await getDocs(productosRef);
        setProductos(
            resp.docs.map((doc) => ({ ...doc.data(), firebaseId: doc.id })) // Guardamos el ID de Firebase en otra propiedad
        );
    };


    useEffect(() => {
        cargarProductos();
    }, []);



    const handleDelete = async (id) => {
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este producto ? ");
        if (confirmacion) {
            const docRef = doc(db, "productos", id);
            await deleteDoc(docRef);
            // Actualizamos el estado local para reflejar el cambio en la UI inmediatamente.
            setProductos(productos.filter(prod => prod.firebaseId !== id));
            alert("Producto eliminado.");
        }
    };


    // En src/Gestion.jsx
    useEffect(() => {
        if (productoAEditar) {
            setDatosForm(productoAEditar);
        } else {
            setDatosForm(estadoInicialForm);
        }
    }, [productoAEditar]);

    return (

        <div>

            <h2>Gestión de Productos</h2>
            <hr />
            <FormularioProductos
                datosForm={datosForm}
                manejarCambio={manejarCambio}
                manejarEnvio={manejarEnvio}
                manejarCambioImagen={manejarCambioImagen}
                modoEdicion={modoEdicion}
                loading={cargando}
            />
            <hr />
            <h3>Lista de Productos</h3>
            <ul>
                {productos.map((prod) => (
                    // 1. Usamos firebaseId como clave única para React
                    <li key={prod.firebaseId}>
                        {prod.nombre} - ${prod.precio}

                        <button onClick={() => manejarEditar(prod)}>Editar</button>

                        {/* 2. CORRECCIÓN AQUÍ: Pasamos prod.firebaseId en lugar de prod.id */}
                        <button onClick={() => handleDelete(prod.firebaseId)}>Eliminar</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Gestion;