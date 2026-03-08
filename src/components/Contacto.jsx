import React, { useState, useEffect } from 'react';
import servicesInicio from '../services/servicesInicio';

function Contacto() {
    const [contactos, setContactos] = useState([]);

    useEffect(() => {
        const cargarContacto = async () => {
            try {
                const data = await servicesInicio.getContacto();
                setContactos(data);
            } catch (error) {
                console.error("Error al cargar contacto:", error);
            }
        };
        cargarContacto();
    }, []);

    return (
        <div className='contacto-page'>
            <div className="contacto-card">
                <h2 className="contacto-title">Contáctanos 🐧</h2>
                <h3 className='texto'>Si tienes alguna duda o sugerencia, no dudes en escribirnos.</h3>
                {contactos.length > 0 ? (
                    contactos.map(c => (
                        <div className="info-contacto" key={c.id}>
                            <strong>{c.tipo}:</strong> {c.valor}
                        </div>
                    ))
                ) : (
                    <div className="info-contacto">Cargando información de contacto...</div>
                )}
            </div>
        </div>
    )
}

export default Contacto;