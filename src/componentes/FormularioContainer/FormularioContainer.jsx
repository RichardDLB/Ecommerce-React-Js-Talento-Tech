// import { useState } from 'react';
// import { FormularioProductos } from '../FormularioProductos/FormularioProductos';

// // 1. IMPORTACIONES CORREGIDAS
// import { collection, addDoc } from "firebase/firestore";
// import { db } from '../../firebase/config'; // Usamos tu config existente

// export function FormularioContainer() {

//     const estadoInicialForm = {
//         id: '',
//         nombre: '',
//         precio: '',
//         stock: '',
//         imagen: '',
//         categoria: '',
//         destacado: false,
//         detalle: '',
//     }

//     const [datosForm, setDatosForm] = useState(estadoInicialForm);

//     const [imagenFile, setImagenFile] = useState(null);

//     const manejarCambio = (evento) => {
//         const { name, value, type, checked } = evento.target;

//         // Manejo especial si tienes un checkbox para "destacado"
//         setDatosForm({
//             ...datosForm,
//             [name]: type === 'checkbox' ? checked : value
//         });
//     };

//     const manejarCambioImagen = (evento) => {
//         setImagenFile(evento.target.files[0]);
//     };

//     const manejarEnvio = async (evento) => {
//         evento.preventDefault();

//         if (!imagenFile) {
//             alert("Por favor, selecciona una imagen para el producto.");
//             return;
//         }

//         const apiKey = '749b450447c2696c0825b7dec23c46ff';
//         const formData = new FormData();
//         formData.append('image', imagenFile);

//         try {
//             console.log("Subiendo imagen a Imgbb...");
//             const respuestaImgbb = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
//                 method: 'POST',
//                 body: formData,
//             });

//             const datosImgbb = await respuestaImgbb.json();

//             if (datosImgbb.success) {
//                 console.log("Imagen subida con éxito. URL:", datosImgbb.data.url);

//                 // 2. CONVERSIÓN DE TIPOS Y COHERENCIA DE PROPIEDADES
//                 const productoCompleto = {
//                     ...datosForm,
//                     id: Number(datosForm.id),         // Guardar como número para tu buscador
//                     precio: Number(datosForm.precio), // Guardar como número para operaciones comerciales
//                     stock: Number(datosForm.stock),   // Guardar como número
//                     imagen: datosImgbb.data.url       // Usamos 'imagen' para que coincida con ProductoDetalle
//                 };

//                 console.log('Enviando datos a firebase:', productoCompleto);

//                 // 3. APUNTAR CORRECTAMENTE A FIRESTORE USANDO TU 'db'
//                 const productosCollection = collection(db, "productos");

//                 await addDoc(productosCollection, productoCompleto);

//                 alert("¡Producto agregado con éxito!");

//                 // Opcional: Limpiar el formulario aquí si lo deseas

//             } else {
//                 throw new Error('La subida de la imagen a Imgbb falló.');
//             }
//         } catch (error) {
//             console.error("Error en el proceso de envío:", error);
//             alert("Hubo un error al procesar el envío. Por favor, intentá de nuevo.");
//         }
//     };

//     return (
//         <FormularioProductos
//             datosForm={datosForm}
//             manejarCambio={manejarCambio}
//             manejarEnvio={manejarEnvio}
//             manejarCambioImagen={manejarCambioImagen}
//         />
//     );
// }