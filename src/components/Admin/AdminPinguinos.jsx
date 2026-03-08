import React, { useState, useEffect } from 'react';
import Swal from '../../utils/swal';
import servicesInicio from '../../services/servicesInicio';

function AdminPinguinos() {
    const [pinguinos, setPinguinos] = useState([]);
    const [idEditando, setIdEditando] = useState(null);
    const [nombre, setNombre] = useState('');
    const [edad, setEdad] = useState('');
    const [lugar, setLugar] = useState('');
    const [imagen, setImagen] = useState('🐧'); // Default emoji image

    const cargarPinguinos = async () => {
        try {
            const data = await servicesInicio.getPinguinos();
            setPinguinos(data);
        } catch (error) {
            console.error("Error al cargar pingüinos:", error);
        }
    };

    useEffect(() => {
        cargarPinguinos();
    }, []);

    const limpiarFormulario = () => {
        setIdEditando(null);
        setNombre('');
        setEdad('');
        setLugar('');
        setImagen('🐧');
    };

    const guardarPinguino = async () => {
        if (!nombre || !edad || !lugar) {
            Swal.fire({ text: "Todos los campos son obligatorios", icon: "warning" });
            return;
        }

        const pinguinoObj = { nombre, edad, lugar, imagen };

        try {
            if (idEditando) {
                await servicesInicio.putPinguino(pinguinoObj, idEditando);
                Swal.fire({ text: "Pingüino actualizado", icon: "success" });
            } else {
                await servicesInicio.postPinguino(pinguinoObj);
                Swal.fire({ text: "Pingüino añadido a la lista", icon: "success" });
            }
            limpiarFormulario();
            cargarPinguinos();
        } catch (error) {
            Swal.fire({ text: "Error procesando la solicitud", icon: "error" });
        }
    };

    const prepararEdicion = (p) => {
        setIdEditando(p.id);
        setNombre(p.nombre);
        setEdad(p.edad);
        setLugar(p.lugar);
        setImagen(p.imagen || '🐧');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const eliminarPinguino = (id) => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: "Quitarás esta opción de apadrinamiento",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await servicesInicio.deletePinguino(id);
                    Swal.fire("Eliminado", "La opción fue elminada", "success");
                    cargarPinguinos();
                } catch (error) {
                    Swal.fire("Error", "No se pudo eliminar al pingüino", "error");
                }
            }
        });
    };

    return (
        <div style={{ width: '100%' }}>
            <h3 className="admin-subtitle">{idEditando ? "Editar Pingüino" : "Añadir Opción de Pingüino"}</h3>
            <div className="admin-form">
                <input type="text" className="admin-input" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
                <input type="number" className="admin-input" placeholder="Edad" value={edad} onChange={(e) => setEdad(e.target.value)} />
                <input type="text" className="admin-input" placeholder="Lugar (ej. Antártida)" value={lugar} onChange={(e) => setLugar(e.target.value)} />

                <button className="admin-button" onClick={guardarPinguino}>{idEditando ? "Actualizar" : "Guardar"}</button>
                {idEditando && <button className="admin-button delete" onClick={limpiarFormulario}>Cancelar</button>}
            </div>

            <h3 className="admin-subtitle" style={{ marginTop: '30px' }}>Opciones Actuales (Apadrinar)</h3>
            <div className="admin-list">
                {pinguinos.map(p => (
                    <div className="admin-list-item" key={p.id}>
                        <div className="admin-list-info">
                            <div><strong>{p.imagen} Nombre:</strong> {p.nombre}</div>
                            <div><strong>Edad:</strong> {p.edad} años</div>
                            <div><strong>Lugar:</strong> {p.lugar}</div>
                        </div>
                        <div className="admin-list-actions">
                            <button className="admin-button edit" onClick={() => prepararEdicion(p)}>Editar</button>
                            <button className="admin-button delete" onClick={() => eliminarPinguino(p.id)}>Eliminar</button>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default AdminPinguinos;
