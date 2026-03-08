import React, { useState, useEffect } from 'react';
import Swal from '../../utils/swal';
import servicesInicio from '../../services/servicesInicio';

function AdminBuzon() {
    const [preguntas, setPreguntas] = useState([]);
    const [idEditando, setIdEditando] = useState(null);
    const [respuesta, setRespuesta] = useState('');
    const [preguntaActiva, setPreguntaActiva] = useState(null);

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

    const limpiarFormulario = () => {
        setIdEditando(null);
        setRespuesta('');
        setPreguntaActiva(null);
    };

    const responder = async () => {
        if (!respuesta) {
            Swal.fire({ text: "La respuesta no puede estar vacía", icon: "warning" });
            return;
        }

        const preguntaObj = {
            ...preguntaActiva,
            respuesta: respuesta
        };

        try {
            await servicesInicio.putPregunta(preguntaObj, idEditando);
            Swal.fire({ text: "Respuesta publicada correctamente", icon: "success" });
            limpiarFormulario();
            cargarBuzon();
        } catch (error) {
            Swal.fire({ text: "Error procesando la solicitud", icon: "error" });
        }
    };

    const prepararRespuesta = (p) => {
        setPreguntaActiva(p);
        setIdEditando(p.id);
        setRespuesta(p.respuesta || '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const eliminarPregunta = (id) => {
        Swal.fire({
            title: "¿Estas seguro?",
            text: "Se eliminará la pregunta permanentemente",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await servicesInicio.deletePregunta(id);
                    Swal.fire("Eliminado", "La pregunta fue eliminada", "success");
                    cargarBuzon();
                } catch (error) {
                    Swal.fire("Error", "No se pudo eliminar", "error");
                }
            }
        });
    };

    return (
        <div style={{ width: '100%' }}>

            {idEditando && (
                <>
                    <h3 className="admin-subtitle">Responder a {preguntaActiva.usuario}</h3>
                    <div className="admin-form">
                        <div style={{ width: '100%', fontSize: '35px', color: '#008fb3', marginBottom: '20px', textAlign: 'left' }}>
                            <strong>Pregunta:</strong> {preguntaActiva.pregunta}
                        </div>
                        <textarea
                            className="admin-input"
                            style={{ width: '100%', minHeight: '150px' }}
                            placeholder="Escribe la respuesta aquí..."
                            value={respuesta}
                            onChange={(e) => setRespuesta(e.target.value)}
                        />

                        <button className="admin-button" onClick={responder}>Publicar Respuesta</button>
                        <button className="admin-button delete" onClick={limpiarFormulario}>Cancelar</button>
                    </div>
                </>
            )}

            <h3 className="admin-subtitle" style={{ marginTop: '30px' }}>Buzón de Usuarios</h3>
            <div className="admin-list">
                {preguntas.length > 0 ? preguntas.map(p => (
                    <div className="admin-list-item" key={p.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '20px' }}>
                        <div className="admin-list-info" style={{ width: '100%' }}>
                            <div style={{ color: '#00eaff' }}><strong>Por:</strong> {p.usuario} <span style={{ fontSize: '20px', color: 'gray' }}>({p.fecha})</span></div>
                            <div><strong>Pregunta:</strong> {p.pregunta}</div>
                            {p.respuesta ? (
                                <div style={{ marginTop: '10px', background: 'rgba(255,255,255,0.7)', padding: '15px', borderRadius: '15px' }}>
                                    <strong>Respuesta:</strong> {p.respuesta}
                                </div>
                            ) : (
                                <div style={{ marginTop: '10px', color: '#ff4c4c' }}><em>Sin responder aún</em></div>
                            )}
                        </div>
                        <div className="admin-list-actions" style={{ width: '100%', justifyContent: 'flex-end' }}>
                            <button className="admin-button edit" onClick={() => prepararRespuesta(p)}>
                                {p.respuesta ? "Editar Respuesta" : "Responder"}
                            </button>
                            <button className="admin-button delete" onClick={() => eliminarPregunta(p.id)}>Eliminar</button>
                        </div>
                    </div>
                )) : <p style={{ fontSize: '40px' }}>No hay preguntas en el buzón.</p>}
            </div>
        </div>
    );
}

export default AdminBuzon;
