import React from 'react'
import { Link } from 'react-router-dom';
import pingui from "../../imgs/pinguinos.png"


function Inicio() {

  return (
    <div className='cuerpo'>
      <br /> <br /> <br /> <br /> <br /> <br /> <br /> <br /> <br /> <br /> <br /> <br />
      <h1 className='titulo'>Ama como un Pingüino</h1> <br /> <br />

      <div className='contenedorCarta'>
        <div className="estrellas"></div>
        <div className="contenido">
          <p>Los pingüinos no se reconocen principalmente por la vista porque sus ojos están evolutivamente adaptados para una visión superior bajo el agua, no en la tierra. En tierra, su visión es menos nítida y dependen más de sus cantos únicos y llamadas vocales para identificarse entre miles, especialmente en colonias densas. Un "ecocanto" es esa conexión única donde solo escuchas a la persona amada entre una multitud de miles.</p>
          <p>Los pingüinos son famosos por sus historias de amor basadas en la fidelidad y el cortejo romántico, donde el macho busca la piedra más perfecta para regalársela a la hembra. Esta tradición simboliza la unión de por vida en muchas especies, quienes crían juntos a sus polluelos y comparten responsabilidades, convirtiéndose en un símbolo de amor eterno en la naturaleza.</p>
          <img src={pingui} alt="" width={1200} height={700} />
        </div>

        <div className='contenedorInfo'>
          <p>De las 18 especies de pingüino que habita el planeta, 10 se encuentran amenazadas, y de estas, 5 están catalogadas como ‘en peligro’ por la Unión Internacional de Conservación de la Naturaleza, de ahí la importancia de llevar a cabo medidas efectivas que ayuden a combatir sus principales amenazas: el calentamiento global, la contaminación de los océanos, la expansión de especies invasoras o la sobrepesca.</p>
        </div>
      </div>


    </div>
  );
};

export default Inicio