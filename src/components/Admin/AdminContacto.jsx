import React, { useState, useEffect } from 'react';
import Swal from '../../utils/swal';
import servicesInicio from '../../services/servicesInicio';

function AdminContacto() {
    const [contactos, setContactos] = useState([]);
    const [idEditando, setIdEditando] = useState(null);
    const [tipo, setTipo] = useState('Email');
    const [valor, setValor] = useState('');

    const cargarContacto = async () => {
        try {
            const data = await servicesInicio.getContacto();
            setContactos(data);
        } catch (error) {
            console.error("Error al cargar contacto:", error);
        }
    };

    useEffect(() => {
        cargarContacto();
    }, []);

    const limpiarFormulario = () => {
        setIdEditando(null);
        setTipo('Email');
        setValor('');
    };

    const guardarContacto = async () => {
        if (!valor) {
            Swal.fire({ text: "Debes ingresar un valor (teléfono, email, dirección...)", icon: "warning" });
            return;
        }

        const contactoObj = { tipo, valor };

        try {
            if (idEditando) {
                await servicesInicio.putContacto(contactoObj, idEditando);
                Swal.fire({ text: "Información actualizada", icon: "success" });
            } else {
                await servicesInicio.postContacto(contactoObj);
                Swal.fire({ text: "Información añadida", icon: "success" });
            }
            limpiarFormulario();
            cargarContacto();
        } catch (error) {
            Swal.fire({ text: "Error procesando la solicitud", icon: "error" });
        }
    };

    const prepararEdicion = (c) => {
        setIdEditando(c.id);
        setTipo(c.tipo);
        setValor(c.valor);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const eliminarContacto = (id) => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: "Se eliminará esta información de contacto",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await servicesInicio.deleteContacto(id);
                    Swal.fire("Eliminado", "La información fue eliminada", "success");
                    cargarContacto();
                } catch (error) {
                    Swal.fire("Error", "No se pudo eliminar", "error");
                }
            }
        });
    };

    return (
        <div style={{ width: '100%' }}>
            <h3 className="admin-subtitle">{idEditando ? "Editar Contacto" : "Añadir Información de Contacto"}</h3>
            <div className="admin-form">
                <select className="admin-select" value={tipo} onChange={(e) => setTipo(e.target.value)}>
                    <option value="Email">Email</option>
                    <option value="Teléfono">Teléfono</option>
                    <option value="Dirección">Dirección</option>
                    <option value="Red Social">Red Social</option>
                    <option value="Otro">Otro</option>
                </select>
                <input type="text" className="admin-input" placeholder="Valor (ej. contacto@ecocanto.com)" value={valor} onChange={(e) => setValor(e.target.value)} />

                <button className="admin-button" onClick={guardarContacto}>{idEditando ? "Actualizar" : "Guardar"}</button>
                {idEditando && <button className="admin-button delete" onClick={limpiarFormulario}>Cancelar</button>}
            </div>

            <h3 className="admin-subtitle" style={{ marginTop: '30px' }}>Información Actual</h3>
            <div className="admin-list">
                {contactos.length > 0 ? contactos.map(c => (
                    <div className="admin-list-item" key={c.id}>
                        <div className="admin-list-info">
                            <div><strong>Tipo:</strong> {c.tipo}</div>
                            <div><strong>Valor:</strong> {c.valor}</div>
                        </div>
                        <div className="admin-list-actions">
                            <button className="admin-button edit" onClick={() => prepararEdicion(c)}>Editar</button>
                            <button className="admin-button delete" onClick={() => eliminarContacto(c.id)}>Eliminar</button>
                        </div>
                    </div>
                )) : <p style={{ fontSize: '40px' }}>No hay información de contacto.</p>}
            </div>
        </div>
    );
}

export default AdminContacto;
