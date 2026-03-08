import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Swal from '../utils/swal'

import logo from '../imgs/image.png'

function Navbar() {
    const navigate = useNavigate()
    const [userLogeado, setUserLogeado] = useState(
        JSON.parse(localStorage.getItem("usuarioLogueado"))
    )

    // Escuchar cambios en localStorage para actualizar la nav
    useEffect(() => {
        const handleStorage = () => {
            setUserLogeado(JSON.parse(localStorage.getItem("usuarioLogueado")))
        }
        window.addEventListener('storage', handleStorage)
        // También revisamos cada vez que el componente se monta
        handleStorage()
        return () => window.removeEventListener('storage', handleStorage)
    }, [])

    const cerrarSesion = () => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: "Cerrarás tu sesión actual",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Sí, salir",
            cancelButtonText: "Cancelar",
            customClass: {
                popup: 'swal-custom-popup',
                title: 'swal-custom-title',
                htmlContainer: 'swal-custom-content',
                content: 'swal-custom-content',
                confirmButton: 'swal-custom-button',
                cancelButton: 'swal-custom-button'
            }
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem("usuarioLogueado")
                setUserLogeado(null)
                navigate("/")
                window.dispatchEvent(new Event("storage"))
            }
        });
    }

    let contenidoNav
    if (userLogeado) {
        if (userLogeado.rol === "Administrador") {
            contenidoNav = (
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to={"/PerfilUsuario"}>Perfil Admin</Link>
                    <Link to="/Contacto">Contacto</Link>
                    <Link to="/Buzon">Buzón</Link>
                    <Link to="/Admin">Admin</Link>
                    <button onClick={cerrarSesion}>Cerrar sesión</button>
                </div>
            )
        } else {
            contenidoNav = (
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to={"/PerfilUsuario"}>Usuario</Link>
                    <Link to="/Contacto">Contacto</Link>
                    <Link to="/Buzon">Buzón</Link>
                    <button onClick={cerrarSesion}>Cerrar sesión</button>
                </div>
            )
        }
    } else {
        contenidoNav = (
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/Contacto">Contacto</Link>
                <Link to="/Buzon">Buzón</Link>
                <Link to="/Login">Login</Link>
                <Link to="/Registro">Registrarse</Link>
            </div>
        )
    }

    return (
        <nav className='navegador'>
            <div className="nav-container">
                <img src={logo} alt="Ecocanto Logo" className="nav-logo" onClick={() => navigate("/")} />
                {contenidoNav}
            </div>
        </nav>
    )
}

export default Navbar
