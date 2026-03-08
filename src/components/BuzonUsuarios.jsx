import React, { useState, useEffect } from 'react';
import Swal from '../utils/swal';
import servicesInicio from '../services/servicesInicio';
import '../styles/buzon.css'; // Crearé esto

function BuzonUsuarios() {
    const [preguntas, setPreguntas] = useState([]);
    const [nuevaPregunta, setNuevaPregunta] = useState('');

    const userLogeado = JSON.parse(localStorage.getItem("usuarioLogueado"));

    const cargarBuzon = async () => {
        try {
            const data = await servicesInicio.getPreguntas();
            setPreguntas(data);
        } catch (error) {
            console.error("Error al cargar buzón:", error);
        }
    };

    useEffect(() => {
        cargarBuzon();
    }, []);

    const enviarPregunta = async () => {
        if (!userLogeado) {
            Swal.fire({ text: "Debes iniciar sesión para preguntar", icon: "warning" });
            return;
        }
        if (!nuevaPregunta) {
            Swal.fire({ text: "Escribe tu pregunta antes de enviar", icon: "warning" });
            return;
        }

        const preguntaObj = {
            usuario: userLogeado.nombre,
            usuarioId: userLogeado.id,
            pregunta: nuevaPregunta,
            respuesta: "",
            fecha: new Date().toLocaleDateString()
        };

        try {
            await servicesInicio.postPregunta(preguntaObj);
            Swal.fire({ text: "Pregunta enviada correctamente", icon: "success" });
            setNuevaPregunta('');
            cargarBuzon();
        } catch (error) {
            Swal.fire({ text: "Error enviando la pregunta", icon: "error" });
        }
    };

    return (
        <div className="buzon-page">
            <div className="buzon-card">
                <h2 className="buzon-title">Buzón de Preguntas 📬</h2>
                <h3 className="texto">¿Tienes dudas? Déjanos una pregunta y nuestros administradores te responderán.</h3>

                {userLogeado ? (
                    <div className="form-buzon">
                        <textarea
                            className="buzon-input"
                            placeholder="Escribe tu pregunta aquí..."
                            value={nuevaPregunta}
                            onChange={(e) => setNuevaPregunta(e.target.value)}
                        />
                        <button className="buzon-button" onClick={enviarPregunta}>Enviar Pregunta</button>
                    </div>
                ) : (
                    <div className="bloqueo-buzon">
                        Inicia sesión para poder hacer preguntas.
                    </div>
                )}

                <div className="lista-preguntas">
                    {preguntas.length > 0 ? preguntas.map(p => (
                        <div className="pregunta-item" key={p.id}>
                            <div className="pregunta-header">
                                <strong>{p.usuario}</strong> preguntó <span className="fecha">({p.fecha})</span>:
                            </div>
                            <div className="pregunta-body">
                                "{p.pregunta}"
                            </div>
                            {p.respuesta ? (
                                <div className="respuesta-admin">
                                    <strong>Respuesta (Administrador):</strong> {p.respuesta}
                                </div>
                            ) : (
                                <div className="respuesta-pendiente">
                                    <em>La pregunta aún no ha sido respondida.</em>
                                </div>
                            )}
                        </div>
                    )) : (
                        <p style={{ fontSize: '30px', color: '#0a0f28' }}>Aún no hay preguntas. ¡Sé el primero!</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default BuzonUsuarios;
