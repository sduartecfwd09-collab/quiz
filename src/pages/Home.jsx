import React from 'react'
import Inicio from '../components/PgPrincipal/Inicio'
import Apadrinar from '../components/PgPrincipal/Apadrinar'
import MapaPinguinos from '../components/PgPrincipal/MapaPinguinos'
import QuizPiguino from '../components/PgPrincipal/QuizPiguino'
import Footer from '../components/Footer'
function Home() {
  return (
    <div>
      <Inicio />
      <Apadrinar />
      <MapaPinguinos />
      <QuizPiguino />
      <Footer />
    </div>
  )
}

export default Home