import { useState } from 'react';
export function Persona({ nombre, rol, linkedinURL, fotoURL }) {


    return (
        <div>
            <h3>{nombre}</h3>
            <p>Rol: {rol}</p>
            <p>LinkedIn: <a href={linkedinURL} target="_blank" rel="noopener noreferrer">Perfil</a></p>
            <div>
                <img src={`${import.meta.env.BASE_URL}${fotoURL.replace(/^\//, '')}`} alt={nombre} width="200" style={{ width: "220px", height: "220px", objectFit: "cover", borderRadius: "20px" }} />
            </div>
        </div>
    );
}