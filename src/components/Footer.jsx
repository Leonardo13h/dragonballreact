import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-body-tertiary py-4 mt-auto">
  <div className="container-fluid">
    <div className="row align-items-center">
      {/* Logo a la izquierda */}
      <div className="col-lg-3 col-md-4 col-12 mb-3 mb-lg-0">
        <a className="navbar-brand d-inline-block" href="#">
        </a>
      </div>

      {/* Menú centrado en desktop, columna en móvil */}
      <div className="col-lg-12 col-md-4 col-12 mb-3 mb-lg-0">
        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 justify-content-center justify-content-lg-start">
          <li className="nav-item me-3 me-lg-4">
            <a className="nav-link" href="#">Personajes</a>
          </li>
          <li className="nav-item me-3 me-lg-4">
            <a className="nav-link" href="#">Transformaciones</a>
          </li>
          <li className="nav-item">
            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Planeta
            </a>
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Tierra</a></li>
              <li><a className="dropdown-item" href="#">Namek</a></li>
              <li><hr className="dropdown-divider" /></li>
              <li><a className="dropdown-item" href="#">Planeta de los Kaioshin</a></li>
            </ul>
          </li>
        </ul>
      </div>
      
    </div>
  </div>
</footer>

  )
}

export default Footer