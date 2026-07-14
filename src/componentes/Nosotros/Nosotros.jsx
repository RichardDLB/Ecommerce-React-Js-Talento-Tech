import React, { useState, useEffect } from 'react';
import { Persona } from '../Persona/Persona';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';

function Nosotros({ Mensaje }) {

    const [nosotros, setNosotros] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    // useEffect(() => {

    //     fetch(`${import.meta.env.BASE_URL}data/nosotros.json`)
    //         .then((respuesta) => {

    //             if (!respuesta.ok) {
    //                 throw new Error('No se pudo cargar la información');
    //             }

    //             return respuesta.json();
    //         })
    //         .then((datos) => {
    //             setNosotros(datos);
    //         })
    //         .catch((error) => {
    //             setError(error.message);
    //         })
    //         .finally(() => {
    //             setCargando(false);
    //         });

    // }, []);

    useEffect(() => {
        const prodDB = collection(db, "nosotros"); // Referencia a la colección "nosotros" en Firestore
        getDocs(prodDB).then((resp) => {
            setNosotros(
                resp.docs.map((doc) => {
                    return { ...doc.data(), id: doc.id }
                })
            );
            setCargando(false);

        })
    }, []); // El array vacío asegura que este efecto se ejecute solo una vez

    if (cargando) {
        return <p>Cargando equipo...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div>

            <h1>{Mensaje}</h1>

            <div
                style={{
                    display: 'flex',
                    gap: '20px',
                    flexWrap: 'wrap',
                    justifyContent: 'center'
                }}
            >

                {nosotros.map((nosotros) => (

                    <Persona
                        key={nosotros.id}
                        id={nosotros.id}
                        nombre={nosotros.nombre}
                        rol={nosotros.rol}
                        linkedinURL={nosotros.linkedinURL}
                        fotoURL={nosotros.fotoURL}
                    />

                ))}

            </div>

        </div>
    );
}

export default Nosotros;