import React, { useState, useEffect } from 'react'
import servicesInicio from '../services/servicesInicio'
import Swal from '../utils/swal'

function Usuario() {

   const [usuarioData, setUsuarioData] = useState(null)
   const [editando, setEditando] = useState(false)

   const [nombre, setNombre] = useState("")
   const [email, setEmail] = useState("")
   const [contrasena, setContrasena] = useState("")

   let usuarioLogueado = JSON.parse(localStorage.getItem("usuarioLogueado"))

   async function cargarUsuario() {
      try {
         let buscar = await servicesInicio.getUsuarios()
         let data = buscar.find(u => u.id === usuarioLogueado.id)
         if (data) {
            setUsuarioData(data)
            setNombre(data.nombre)
            setEmail(data.email)
            setContrasena(data.contrasena)
         }
      } catch (error) {
         console.error("Error al cargar usuario:", error)
      }
   }

   useEffect(() => {
      if (usuarioLogueado) {
         cargarUsuario()
      }
   }, [])

   const activarEdicion = () => {
      setEditando(true)
   }

   const cancelarEdicion = () => {
      setEditando(false)
      setNombre(usuarioData.nombre)
      setEmail(usuarioData.email)
      setContrasena(usuarioData.contrasena)
   }

   const guardarCambios = async () => {
      if (!nombre || !email || !contrasena) {
         Swal.fire({ text: "Campos obligatorios", icon: "warning", confirmButtonText: "Entendido" });
         return;
      }

      // Validar email
      const dominiosPermitidos = [
         ".com", ".net", ".org", ".info",
         ".es", ".mx", ".co", ".eu",
         ".shop", ".tech", ".barcelona", ".app"
      ];
      const tieneDominioValido = dominiosPermitidos.some(dominio => email.endsWith(dominio));
      if (!email.includes("@") || !tieneDominioValido || email.length <= 12) {
         Swal.fire({ title: "Error", text: "Ingrese un correo válido", icon: "error" });
         return;
      }

      if (contrasena.length < 6) {
         Swal.fire({ title: "Error", text: "La contraseña debe tener al menos 6 caracteres", icon: "error" });
         return;
      }

      // Validar que no exista otro correo o contrasena igual
      let todos = await servicesInicio.getUsuarios();

      const existEmail = todos.find(u => u.email === email && u.id !== usuarioData.id);
      if (existEmail) {
         Swal.fire({ title: "Error", text: "Este correo ya está registrado por otro usuario", icon: "error" });
         return;
      }

      const existPass = todos.find(u => u.contrasena === contrasena && u.id !== usuarioData.id);
      if (existPass) {
         Swal.fire({ title: "Error", text: "Esta contraseña ya está en uso", icon: "error" });
         return;
      }

      let objActualizado = {
         ...usuarioData,
         nombre: nombre,
         email: email,
         contrasena: contrasena
      };

      try {
         let guardado = await servicesInicio.putUsuarios(objActualizado, usuarioData.id);
         setUsuarioData(guardado);
         setEditando(false);

         // Actualizar localStorage
         const userLog = JSON.parse(localStorage.getItem("usuarioLogueado"));
         userLog.nombre = guardado.nombre;
         userLog.email = guardado.email;
         localStorage.setItem("usuarioLogueado", JSON.stringify(userLog));

         // Despachar evento para Navbar si usa el nombre
         window.dispatchEvent(new Event("storage"));

         Swal.fire({ title: "Éxito", text: "Tu información ha sido actualizada", icon: "success" });
      } catch (error) {
         Swal.fire({ text: "Error procesando la solicitud", icon: "error" });
      }
   }

   if (!usuarioLogueado) {
      return (
         <div className='usuario-page'>
            <div className="usuario-card">
               <h2 className="usuario-title">No hay sesión</h2>
               <p style={{ fontSize: '50px', color: '#0a0f28' }}>Por favor, inicia sesión para ver tu perfil.</p>
            </div>
         </div>
      )
   }

   return (
      <div className='usuario-page'>
         {usuarioData ? (
            <div className="usuario-card">
               <h2 className="usuario-title">Mi Perfil</h2>

               {!editando ? (
                  <>
                     <div className="info-usuario">
                        <strong>Nombre:</strong> {usuarioData.nombre}
                     </div>
                     <div className="info-usuario">
                        <strong>Email:</strong> {usuarioData.email}
                     </div>
                     <div className="info-usuario">
                        <strong>Password:</strong> {usuarioData.contrasena}
                     </div>
                     <button
                        onClick={activarEdicion}
                        style={{
                           fontFamily: 'Outfit, sans-serif', fontSize: '50px',
                           padding: '20px 60px', borderRadius: '25px',
                           background: 'linear-gradient(135deg, #00eaff, #008fb3)',
                           border: 'none', cursor: 'pointer', fontWeight: 'bold',
                           marginTop: '30px', boxShadow: '0 10px 30px rgba(0, 234, 255, 0.3)',
                           color: '#0a0f28'
                        }}>
                        Editar Perfil
                     </button>
                  </>
               ) : (
                  <div style={{ width: '85%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                     <input
                        type="text"
                        value={nombre}
                        placeholder="Nombre"
                        onChange={e => setNombre(e.target.value)}
                        style={{ fontFamily: 'Outfit, sans-serif', fontSize: '40px', padding: '20px', borderRadius: '15px', border: '3px solid rgba(0,0,0,0.2)', background: 'rgba(255, 255, 255, 0.8)', color: '#000' }}
                     />
                     <input
                        type="email"
                        value={email}
                        placeholder="Email"
                        onChange={e => setEmail(e.target.value)}
                        style={{ fontFamily: 'Outfit, sans-serif', fontSize: '40px', padding: '20px', borderRadius: '15px', border: '3px solid rgba(0,0,0,0.2)', background: 'rgba(255, 255, 255, 0.8)', color: '#000' }}
                     />
                     <input
                        type="text"
                        value={contrasena}
                        placeholder="Contraseña"
                        onChange={e => setContrasena(e.target.value)}
                        style={{ fontFamily: 'Outfit, sans-serif', fontSize: '40px', padding: '20px', borderRadius: '15px', border: '3px solid rgba(0,0,0,0.2)', background: 'rgba(255, 255, 255, 0.8)', color: '#000' }}
                     />
                     <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '30px' }}>
                        <button
                           onClick={guardarCambios}
                           style={{
                              fontFamily: 'Outfit, sans-serif', fontSize: '40px',
                              padding: '15px 40px', borderRadius: '25px',
                              background: 'linear-gradient(135deg, #00eaff, #008fb3)',
                              border: 'none', cursor: 'pointer', fontWeight: 'bold',
                              boxShadow: '0 10px 20px rgba(0, 234, 255, 0.3)',
                              color: '#0a0f28'
                           }}>
                           Guardar
                        </button>
                        <button
                           onClick={cancelarEdicion}
                           style={{
                              fontFamily: 'Outfit, sans-serif', fontSize: '40px',
                              padding: '15px 40px', borderRadius: '25px',
                              background: 'linear-gradient(135deg, #ff4c4c, #b30000)',
                              color: 'white',
                              border: 'none', cursor: 'pointer', fontWeight: 'bold',
                              boxShadow: '0 10px 20px rgba(255, 76, 76, 0.3)'
                           }}>
                           Cancelar
                        </button>
                     </div>
                  </div>
               )}
            </div>
         ) : (
            <div className="usuario-card">
               <h2 className="usuario-title">Cargando...</h2>
            </div>
         )}
      </div>
   )
}

export default Usuario