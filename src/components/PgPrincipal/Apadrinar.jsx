import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Swal from '../../utils/swal';
import servicesInicio from '../../services/servicesInicio';


function Apadrinar() {
  const navigate = useNavigate();
  const [userLogeado, setUserLogeado] = useState(
    JSON.parse(localStorage.getItem("usuarioLogueado"))
  );

  useEffect(() => {
    const checkUser = () => {
      setUserLogeado(JSON.parse(localStorage.getItem("usuarioLogueado")));
    };
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, []);

  const [pinguinoSeleccionado, setPinguinoSeleccionado] = useState(null);
  const [nombreDonador, setNombreDonador] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [confirmado, setConfirmado] = useState(false);

  const [pinguinos, setPinguinos] = useState([]);

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await servicesInicio.getPinguinos();
        setPinguinos(data);
      } catch (e) {
        console.error("Error al cargar pinguinos", e);
      }
    };
    cargar();
  }, []);

  const seleccionarPinguino = (p) => {
    setPinguinoSeleccionado(p);
    setConfirmado(false);
  };

  const confirmarDonacion = () => {

    // validación básica
    if (
      nombreDonador.trim() === "" ||
      cantidad === "" ||
      Number(cantidad) <= 0
    ) {
      Swal.fire({ text: "Por favor completa todos los campos y usa una cantidad positiva", icon: "warning", confirmButtonText: "Entendido" });
      return;
    }

    // mostrar alerta de confirmación antes de cambiar el estado
    Swal.fire({
      title: "¿Estás seguro?",
      text: `Vas a donar $${cantidad} a ${pinguinoSeleccionado?.nombre}.`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sí, confirmar",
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
        setConfirmado(true);
        // antigua lógica: ya no guardamos nada
      }
    });
  };

  const volver = () => {

    setPinguinoSeleccionado(null);
    setNombreDonador("");
    setCantidad("");
    setMensaje("");
    setConfirmado(false);

  };

  if (!userLogeado) {
    return (
      <section className="apadrinar">
        <h2>Apadrina un pingüino 🐧</h2>
        <div className="bloqueo-login">
          <p>Para apadrinar a uno de nuestros pingüinos y ayudar a su conservación, es necesario que inicies sesión.</p>
          <button onClick={() => navigate("/Login")}>Ir al Login</button>
          <p style={{ marginTop: '20px', fontSize: '30px' }}>
            ¿No tienes cuenta? <Link to="/Registro" style={{ color: '#00eaff', textDecoration: 'none' }}>Regístrate aquí</Link>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="apadrinar">
      <h2>Apadrina un pingüino 🐧</h2>

      {!pinguinoSeleccionado && (

        <div className="contenedor-pinguinos">

          {pinguinos.map((p) => (
            <div key={p.id} className="card-pinguino">

              <h3>{p.imagen || '🐧'} {p.nombre}</h3>

              <p>Edad: {p.edad} años</p>

              <p>Ubicación: {p.lugar}</p>

              <button onClick={() => seleccionarPinguino(p)}>
                Apadrinar
              </button>

            </div>
          ))}

        </div>

      )}

      {pinguinoSeleccionado && !confirmado && (

        <div className="form-apadrinar">

          <h3>
            Estás apadrinando a {pinguinoSeleccionado.nombre} 🐧
          </h3>

          <p>Edad: {pinguinoSeleccionado.edad} años</p>
          <p>Ubicación: {pinguinoSeleccionado.lugar}</p>

          <div>

            <label>Tu nombre:</label>

            <input
              type="text"
              placeholder="Escribe tu nombre"
              value={nombreDonador}
              onChange={(e) => setNombreDonador(e.target.value)}
            />

          </div>

          <div>

            <label>Cantidad a donar ($):</label>

            <input
              type="number"
              placeholder="Ej: 10"
              min="0"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
            />

          </div>

          <div>

            <label>Mensaje para el pingüino:</label>

            <textarea
              placeholder="Escribe un mensaje bonito..."
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
            />

          </div>

          <div className="botones-apadrinar">

            <button onClick={confirmarDonacion}>
              Confirmar donación
            </button>

            <button onClick={volver}>
              Cancelar
            </button>

          </div>

        </div>

      )}

      {confirmado && (

        <div className="confirmacion-donacion">

          <h3>¡Gracias {nombreDonador}! 💙</h3>

          <p>
            Ahora eres padrino de {pinguinoSeleccionado.nombre}.
          </p>

          <p>
            Has donado: ${cantidad}
          </p>

          {mensaje && (
            <p>
              Tu mensaje: "{mensaje}"
            </p>
          )}

          <button onClick={volver}>
            Apadrinar otro pingüino
          </button>

        </div>

      )}

    </section>
  );
}

export default Apadrinar;