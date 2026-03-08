import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import LoginUsuario from '../pages/LoginUsuario';
import RegistroUsuario from '../pages/RegistroUsuario';
import InfoUsuario from '../pages/InfoUsuario';
import Contacto from '../pages/Contacto';
import Buzon from '../pages/Buzon';
import Admin from '../pages/Admin';


const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/Login' element={<LoginUsuario />} />
      <Route path='/Registro' element={<RegistroUsuario />} />
      <Route path='/PerfilUsuario' element={<InfoUsuario />} />
      <Route path='/Contacto' element={<Contacto />} />
      <Route path='/Buzon' element={<Buzon />} />
      <Route path='/Admin' element={<Admin />} />
    </Routes>

  );
};

export default Routing
