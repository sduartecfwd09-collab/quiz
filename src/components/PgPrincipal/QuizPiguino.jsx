import React from 'react'
import { useState } from "react";

function QuizPiguino() {
    const [resultado, setResultado] = useState("");

  const responder = (tipo) => {

    if (tipo === "aventurero") {
      setResultado("Eres un Pingüino Adelia 🐧");
    }

    if (tipo === "tranquilo") {
      setResultado("Eres un Pingüino Emperador 🐧");
    }

    if (tipo === "sociable") {
      setResultado("Eres un Pingüino Humboldt 🐧");
    }

  };


  return (
   <section className="quiz">

      <h2>¿Qué pingüino eres?</h2>

      <p>¿Qué actividad prefieres?</p>

      <div className="opciones-quiz">

        <button onClick={() => responder("aventurero")}>
          Explorar el océano
        </button>

        <button onClick={() => responder("tranquilo")}>
          Descansar en el hielo
        </button>

        <button onClick={() => responder("sociable")}>
          Jugar con otros pingüinos
        </button>

      </div>

      <div className="resultado-quiz">

        <h3>{resultado}</h3>

      </div>

    </section>
  );
}

export default QuizPiguino