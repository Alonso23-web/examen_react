import './App.css';
import {BrowserRouter, NavLink ,Route,Routes} from 'react-router-dom'; 
import Hernandez from './componentes/Hernandez';
import Alonso from './componentes/Alonso';
import Ricardo from './componentes/Ricardo';

function App() {
  return (
    <div className='App'>

      <BrowserRouter>
      <header>
       <nav className="navbar navbar-expand-lg bg-dark text-white">
  <div className="container-fluid">

    <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item me-5">
           <NavLink to = "/" className="nav-link text-white">Inicio</NavLink>
        </li>
        <li className="nav-item me-5">
          <NavLink to="/servicios" className="nav-link text-white">Servicios</NavLink>
        </li>
        <li className="nav-item me-5">
          <NavLink to="/contacto" className="nav-link text-white">Contacto</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>
      </header>

      <Routes>
       <Route path='/'element={<Ricardo/>}></Route>
       <Route path='/servicios'element={<Alonso/>}></Route>
       <Route path='/contacto'element={<Hernandez/>}></Route>

      </Routes>
      </BrowserRouter>

      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <h5>Mi Sitio Web</h5>
              <p>Una aplicación React con Bootstrap para practicar componentes.</p>
            </div>
            <div className="col-md-4">
              <h5>Síguenos</h5>
              <ul className="list-unstyled">
                <li><a href="https://facebook.com" className="text-white text-decoration-none">Facebook</a></li>
                <li><a href="https://twitter.com" className="text-white text-decoration-none">Twitter</a></li>
                <li><a href="https://instagram.com" className="text-white text-decoration-none">Instagram</a></li>
                <li><a href="https://linkedin.com" className="text-white text-decoration-none">LinkedIn</a></li>
              </ul>
            </div>
            <div className="col-md-4">
              <h5>Contacto</h5>
              <p>Email: info@misitioweb.com</p>
              <p>Teléfono: +123 456 7890</p>
            </div>
          </div>
          <hr className="my-4" />
          <div className="text-center">
            <p>&copy; 2025 Mi Sitio Web. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
