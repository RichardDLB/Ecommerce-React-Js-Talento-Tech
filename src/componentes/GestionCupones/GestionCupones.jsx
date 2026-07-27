import React, { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';

function GestionCupones() {
    const [cupones, setCupones] = useState([]);
    const [codigo, setCodigo] = useState('');
    const [descuento, setDescuento] = useState('');

    // Estado para controlar si estamos editando y qué cupón estamos editando
    const [idEditando, setIdEditando] = useState(null);

    // 1. LEER CUPONES (READ)
    const obtenerCupones = async () => {
        try {
            const respuesta = await getDocs(collection(db, 'cupones'));
            const lista = respuesta.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));
            setCupones(lista);
        } catch (error) {
            console.log("Error al obtener los cupones:", error);
            alert("Ocurrió un error al obtener los cupones");
        }
    };

    // 2. CREAR O EDITAR CUPÓN (CREATE / UPDATE)
    const guardarCupon = async (e) => {
        e.preventDefault(); // Evita que la página se recargue

        // Validación simple
        if (!codigo.trim() || !descuento) {
            alert("Por favor, completa todos los campos");
            return;
        }

        try {
            if (idEditando === null) {
                // MODO CREAR
                await addDoc(collection(db, 'cupones'), {
                    codigo: codigo.toUpperCase(), // Guardar siempre en mayúsculas
                    descuento: Number(descuento)  // Asegurar que sea un número
                });
                alert("Cupón creado con éxito");
            } else {
                // MODO EDITAR
                const cuponRef = doc(db, 'cupones', idEditando);
                await updateDoc(cuponRef, {
                    codigo: codigo.toUpperCase(),
                    descuento: Number(descuento)
                });
                alert("Cupón actualizado con éxito");
                setIdEditando(null); // Salir del modo edición
            }

            // Limpiar el formulario y refrescar la lista
            setCodigo('');
            setDescuento('');
            obtenerCupones();
        } catch (error) {
            console.log("Error al guardar el cupón:", error);
            alert("Ocurrió un error al guardar");
        }
    };

    // 3. CARGAR DATOS EN EL FORMULARIO PARA EDITAR
    const activarEdicion = (cupon) => {
        setIdEditando(cupon.id);
        setCodigo(cupon.codigo);
        setDescuento(cupon.descuento);
    };

    // 4. CANCELAR EDICIÓN
    const cancelarEdicion = () => {
        setIdEditando(null);
        setCodigo('');
        setDescuento('');
    };

    // 5. ELIMINAR CUPÓN (DELETE)
    const eliminarCupon = async (id) => {
        if (window.confirm("¿Estás seguro de que deseas eliminar este cupón?")) {
            try {
                await deleteDoc(doc(db, 'cupones', id));
                alert("Cupón eliminado con éxito");
                obtenerCupones();
            } catch (error) {
                console.log("Error al eliminar:", error);
            }
        }
    };

    useEffect(() => {
        obtenerCupones();
    }, []);

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h2>Administración de Cupones</h2>

            {/* FORMULARIO ÚNICO PARA CREAR Y EDITAR */}
            <form onSubmit={guardarCupon} style={{ marginBottom: '30px', padding: '15px', border: '1px dashed gray' }}>
                <h3>{idEditando ? 'Editar Cupón' : 'Crear Nuevo Cupón'}</h3>

                <div style={{ marginBottom: '10px' }}>
                    <label>Código del Cupón: </label>
                    <input
                        type="text"
                        value={codigo}
                        onChange={(e) => setCodigo(e.target.value)}
                        placeholder="Ej: VERANO20"
                    />
                </div>

                <div style={{ marginBottom: '10px' }}>
                    <label>Descuento (%): </label>
                    <input
                        type="number"
                        value={descuento}
                        onChange={(e) => setDescuento(e.target.value)}
                        placeholder="Ej: 15"
                        min="1"
                        max="100"
                    />
                </div>

                <button type="submit">
                    {idEditando ? 'Guardar Cambios' : 'Crear Cupón'}
                </button>

                {idEditando && (
                    <button type="button" onClick={cancelarEdicion} style={{ marginLeft: '10px', backgroundColor: 'silver' }}>
                        Cancelar
                    </button>
                )}
            </form>

            {/* LISTADO DE CUPONES */}
            <h3>Listado de cupones</h3>
            {cupones.length === 0 ? (
                <p>No hay cupones disponibles.</p>
            ) : (
                cupones.map((cupon) => (
                    <div key={cupon.id} style={{ border: '1px solid gray', marginBottom: '10px', padding: '10px', borderRadius: '5px' }}>
                        <p><strong>Código:</strong> {cupon.codigo}</p>
                        <p><strong>Descuento:</strong> {cupon.descuento}%</p>

                        {/* CONTENEDOR FLEX PARA CENTRAR Y SEPARAR LOS BOTONES */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '15px',
                            marginTop: '10px'
                        }}>
                            <button onClick={() => activarEdicion(cupon)}>
                                Editar
                            </button>
                            <button onClick={() => eliminarCupon(cupon.id)}>
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}

export default GestionCupones;