import React, { useState, useEffect } from 'react';
import Swal from '../../utils/swal';
import servicesInicio from '../../services/servicesInicio';

function AdminUsers() {
    const [usuarios, setUsuarios] = useState([]);
    const [idEditando, setIdEditando] = useState(null);
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [rol, setRol] = useState('usuario');

    const [primerAdminId, setPrimerAdminId] = useState(null);

    const userLogeado = JSON.parse(localStorage.getItem("usuarioLogueado"));

    const cargarUsuarios = async () => {
        try {
            const data = await servicesInicio.getUsuarios();
            setUsuarios(data);

            // Encontrar el primer administrador de la base de datos
            const primerAd = data.find(u => u.rol === "Administrador");
            if (primerAd) setPrimerAdminId(primerAd.id);

        } catch (error) {
            console.error("Error al cargar usuarios:", error);
        }
    };

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const limpiarFormulario = () => {
        setIdEditando(null);
        setNombre('');
        setEmail('');
        setContrasena('');
        setRol('usuario');
    };

    const validarFormulario = () => {
        if (!nombre || !email || !contrasena) {
            Swal.fire({ text: "Campos obligatorios", icon: "warning", confirmButtonText: "Entendido" });
            return false;
        }
        if (!email.includes("@") || email.length <= 12) {
            Swal.fire({ title: "Error", text: "Ingrese un correo válido", icon: "error", confirmButtonText: "OK" });
            return false;
        }
        if (contrasena.length < 6) {
            Swal.fire({ title: "Error", text: "La contraseña debe tener al menos 6 caracteres", icon: "error" });
            return false;
        }
        return true;
    };

    const guardarUsuario = async () => {
        if (!validarFormulario()) return;

        const existEmail = usuarios.find(u => u.email === email && u.id !== idEditando);
        if (existEmail) {
            Swal.fire({ title: "Error", text: "Este correo ya está registrado", icon: "error" });
            return;
        }

        const usuarioObj = { nombre, email, contrasena, rol };

        try {
            if (idEditando) {
                await servicesInicio.putUsuarios(usuarioObj, idEditando);
                Swal.fire({ text: "Usuario actualizado", icon: "success", confirmButtonText: "Aceptar" });
            } else {
                await servicesInicio.postUsuarios(usuarioObj);
                Swal.fire({ text: "Usuario creado", icon: "success", confirmButtonText: "Aceptar" });
            }
            limpiarFormulario();
            cargarUsuarios();
        } catch (error) {
            Swal.fire({ text: "Error procesando la solicitud", icon: "error" });
        }
    };

    const prepararEdicion = (usuario) => {
        setIdEditando(usuario.id);
        setNombre(usuario.nombre);
        setEmail(usuario.email);
        setContrasena(usuario.contrasena);
        setRol(usuario.rol);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const eliminarUsuario = (id) => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: "Esta acción no se puede deshacer",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await servicesInicio.deleteUsuarios(id);
                    Swal.fire("Eliminado", "El usuario fue eliminado", "success");
                    cargarUsuarios();
                } catch (error) {
                    Swal.fire("Error", "No se pudo eliminar al usuario", "error");
                }
            }
        });
    };

    // Solo el primer admin puede cambiar roles (o a sí mismo si acaso, pero la regla es "solo el primer admin")
    const esPrimerAdmin = userLogeado && userLogeado.id === primerAdminId;

    return (
        <div style={{ width: '100%' }}>
            <h3 className="admin-subtitle">{idEditando ? "Editar Usuario" : "Crear Nuevo Usuario"}</h3>
            <div className="admin-form">
                <input type="text" className="admin-input" placeholder="Nombre completo" value={nombre} onChange={(e) => setNombre(e.target.value)} />
                <input type="email" className="admin-input" placeholder="Correo" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="text" className="admin-input" placeholder="Contraseña" value={contrasena} onChange={(e) => setContrasena(e.target.value)} />

                <select
                    className="admin-select"
                    value={rol}
                    onChange={(e) => setRol(e.target.value)}
                    disabled={!esPrimerAdmin}
                    title={!esPrimerAdmin ? "Solo el primer administrador puede cambiar roles" : ""}
                >
                    <option value="usuario">Usuario</option>
                    <option value="Administrador">Administrador</option>
                </select>

                <button className="admin-button" onClick={guardarUsuario}>{idEditando ? "Actualizar" : "Guardar"}</button>
                {idEditando && <button className="admin-button delete" onClick={limpiarFormulario}>Cancelar</button>}
            </div>

            <h3 className="admin-subtitle" style={{ marginTop: '30px' }}>Lista de Usuarios</h3>
            <div className="admin-list">
                {usuarios.map(u => (
                    <div className="admin-list-item" key={u.id}>
                        <div className="admin-list-info">
                            <div><strong>Nombre:</strong> {u.nombre}</div>
                            <div><strong>Email:</strong> {u.email}</div>
                            <div><strong>Contraseña:</strong> {u.contrasena}</div>
                            <div><strong>Rol:</strong> {u.rol}</div>
                        </div>
                        <div className="admin-list-actions">
                            <button className="admin-button edit" onClick={() => prepararEdicion(u)}>Editar</button>
                            <button className="admin-button delete" onClick={() => eliminarUsuario(u.id)}>Eliminar</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminUsers;
