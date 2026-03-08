import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from '../../utils/swal'
import servicesInicio from '../../services/servicesInicio'
import '../../styles/registro.css'

function Registro() {

  const [nombre, setNombre] = useState("")
  const [contrasena, setContrasena] = useState("")
  const [email, setEmail] = useState("")
  const navigate = useNavigate()

  async function registro() {

    if (!nombre || !contrasena || !email) {
      Swal.fire({
        text: "Campos obligatorios",
        icon: "warning",
        confirmButtonText: "Entendido"
      });
      return
    }

    const dominiosPermitidos = [
      ".com", ".net", ".org", ".info",
      ".es", ".mx", ".co", ".eu",
      ".shop", ".tech", ".barcelona", ".app"
    ];

    const tieneDominioValido = dominiosPermitidos.some(dominio =>
      email.endsWith(dominio)
    );

    if (
      !email.includes("@") ||
      !tieneDominioValido ||
      email.length <= 12
    ) {
      Swal.fire({
        title: "Error",
        text: "Ingrese un correo válido que contenga '@', un dominio permitido y tenga más de 12 caracteres",
        icon: "error",
        confirmButtonText: "OK"
      });
      return;
    }


    let usuario = await servicesInicio.getUsuarios();
    console.log(usuario);

    let usuarioNuevo = usuario.find(inicio => email === inicio.email);
    console.log(usuarioNuevo);

    if (usuarioNuevo) {
      Swal.fire({
        title: "Error",
        text: "Este correo ya está registrado",
        icon: "error",
        confirmButtonText: "OK"
      });
      return;
    }

    if (contrasena.length < 6) {
      Swal.fire({
        title: "Error",
        text: "La contraseña debe tener al menos 6 caracteres",
        icon: "error",
        confirmButtonText: "OK"
      });
      return;
    }

    let nuevoUsuario = usuario.find(inicio => contrasena === inicio.contrasena);
    console.log(nuevoUsuario);

    if (nuevoUsuario) {
      Swal.fire({
        title: "Error",
        text: "Esta contraseña ya está registrada",
        icon: "error",
        confirmButtonText: "OK"
      });
      return;
    }
let usuarios ={}
if (usuario.length===0) {
      let objRegistro = {
      nombre: nombre,
      contrasena: contrasena,
      email: email,
      rol: "Administrador",
      
    }
      usuarios = await servicesInicio.postUsuarios(objRegistro)
}else{


   let objRegistro = {
      nombre: nombre,
      contrasena: contrasena,
      email: email,
      rol: "usuario",
    }
     usuarios = await servicesInicio.postUsuarios(objRegistro)
    }


    try {
      console.log("Respuesta del servidor:", usuario);

      Swal.fire({
        text: "Registro exitoso",
        icon: "success",
        confirmButtonText: "Continuar",
      });

      navigate("/Login")
    } catch (error) {
      console.error("Error en el registro:", error);
      Swal.fire({
        text: "Error al registrar: " + error.message,
        icon: "error",
        confirmButtonText: "Reintentar",
      });
    }
  }


  return (
    <div className='registro-page'>
      <div className='registro-card'>
        <h2 className='registro-title'>Registro</h2>
        <input
          type="text"
          className='registro-input'
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="password"
          className='registro-input'
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
        />

        <input
          type="email"
          className='registro-input'
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className='registro-button' onClick={registro}>
          Registrarse
        </button>
      </div>
    </div>
  )
}

export default Registro