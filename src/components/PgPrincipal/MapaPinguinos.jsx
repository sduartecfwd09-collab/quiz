import React from 'react'
import { useState } from "react";

function MapaPinguinos() {
    const [info, setInfo] = useState("");

  const mostrarInfo = (lugar) => {

    if (lugar === "antartida") {
      setInfo("Pingüino Emperador - Vive en la Antártida");
    }

    if (lugar === "chile") {
      setInfo("Pingüino de Humboldt - Vive en Chile");
    }

    if (lugar === "argentina") {
      setInfo("Pingüino de Magallanes - Vive en Argentina");
    }

    if (lugar === "sudafrica") {
      setInfo("Pingüino Africano - Vive en Sudáfrica");
    }

  };

  return (
 <section className="mapa">

      <h2>¿Dónde viven los pingüinos?</h2>

      <div className="botones-mapa">

        <button onClick={() => mostrarInfo("antartida")}>
          Antártida
        </button>

        <button onClick={() => mostrarInfo("chile")}>
          Chile
        </button>

        <button onClick={() => mostrarInfo("argentina")}>
          Argentina
        </button>

        <button onClick={() => mostrarInfo("sudafrica")}>
          Sudáfrica
        </button>

      </div>

      <div className="info-pinguino">

        <p>{info}</p>

      </div>

    </section>
  );
}

export default MapaPinguinos