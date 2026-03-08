import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from '../../utils/swal'
import services from '../../services/servicesInicio'
import '../../styles/login.css'

function Login() {

  const [nombre, setNombre] = useState("")
  const [contrasena, setContrasena] = useState("")
  const navigate = useNavigate()

  const iniciarSesion = async () => {

    if (!nombre || !contrasena) {
      Swal.fire({
        text: "Campos obligatorios",
        icon: "warning",
        confirmButtonText: "Entendido",
      })
      return
    }

    try {
      const listaUsuarios = await services.getUsuarios()
      const usuarioVerificado = listaUsuarios.find(u => u.nombre === nombre && u.contrasena === contrasena)

      if (usuarioVerificado) {
        localStorage.setItem("usuarioLogueado", JSON.stringify(usuarioVerificado))
        window.dispatchEvent(new Event("storage"))
        navigate("/")
      } else {
        Swal.fire({
          text: "Credenciales incorrectas",
          icon: "error",
          confirmButtonText: "Reintentar",
          customClass: {
            popup: 'swal-custom-popup',
            title: 'swal-custom-title',
            htmlContainer: 'swal-custom-content',
            content: 'swal-custom-content',
            confirmButton: 'swal-custom-button'
          }
        })
      }
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      Swal.fire({
        text: "Error de conexión con el servidor",
        icon: "error",
        confirmButtonText: "Entendido",
      });
    }
  }

  return (
    <div className='login-page'>
      <div className='login-card'>
        <h2 className='login-title'>Login</h2>

        <input
          type="text"
          className='login-input'
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="password"
          className='login-input'
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
        />

        <button className='login-button' onClick={iniciarSesion}>
          Iniciar sesión
        </button>
      </div>
    </div>
  )
}

export default Login