import React from 'react'
import { Link } from 'react-router-dom'
import FiltroPlaneta from './FiltroPlaneta';

const Header = () => {
  return (
    <nav 
      className="navbar navbar-expand-lg py-3"
      style={{
        background: 'linear-gradient(135deg, #FF6200 0%, #FF8C00 50%, #FFA500 100%)',
        boxShadow: '0 4px 20px rgba(255, 98, 0, 0.6)',
        borderBottom: '4px solid #FFD700'
      }}
    >
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand fw-bold" to="/" style={{ fontSize: '1.8rem' }}>
          <img 
            src="/logo.png" 
            alt="Dragon Ball" 
            width={220} 
            style={{ 
              filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.8))',
              borderRadius: '10px'
            }} 
          />
          <span className="ms-2 text-white fw-bold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
            DRAGON BALL 
          </span>
        </Link>

        {/* Botón toggle */}
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarDragonBall"
          aria-controls="navbarDragonBall" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
          style={{ 
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            borderRadius: '8px'
          }}
        >
          <span className="navbar-toggler-icon" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>

        <div className="collapse navbar-collapse" id="navbarDragonBall">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item mx-3">
              <Link 
                to="personajes" 
                className="nav-link active fw-bold px-4 py-2 rounded-pill" 
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  color: '#FFF',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                  transition: 'all 0.3s ease',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255,215,0,0.3)';
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 5px 15px rgba(255,215,0,0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.15)';
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                👤 Personajes
              </Link>
            </li>
            
            <li className="nav-item mx-3">
              <Link 
                to="transformaciones" 
                className="nav-link fw-bold px-4 py-2 rounded-pill" 
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  color: '#FFF',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                  transition: 'all 0.3s ease',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255,215,0,0.3)';
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 5px 15px rgba(255,215,0,0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.15)';
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                ⚡ Transformaciones
              </Link>
            </li>
            <li className="nav-item mx-3">
              <Link 
                to="Planetas" 
                className="nav-link fw-bold px-4 py-2 rounded-pill" 
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  color: '#FFF',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                  transition: 'all 0.3s ease',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255,215,0,0.3)';
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 5px 15px rgba(255,215,0,0.5)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255,255,255,0.15)';
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                 Planetas
              </Link>
            </li>

            {/* Dropdown Planetas */}
            <li className="nav-item mx-3 dropdown">
              <Link 
                to="planeta" 
                className="nav-link dropdown-toggle fw-bold px-4 py-2 rounded-pill" 
                role="button" 
                data-bs-toggle="dropdown" 
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  color: '#FFF',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                  transition: 'all 0.3s ease',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
              >
                🌍 Planetas
              </Link>
              <ul className="dropdown-menu" style={{ 
                background: 'linear-gradient(135deg, #ffa200 0%, #ff3300 100%)',
                border: 'none',
                boxShadow: '0 10px 30px rgba(255,98,0,0.7)'
              }}>
                <FiltroPlaneta/>
              </ul>
            </li>
          </ul>

          {/* Search */}
          <form className="d-flex" role="search">
            <input 
              className="form-control me-2 rounded-pill px-4" 
              type="search" 
              placeholder="🔍 Buscar guerreros..." 
              aria-label="Search"
              style={{
                background: 'rgba(255,255,255,0.95)',
                border: '2px solid rgba(255,255,255,0.5)',
                backdropFilter: 'blur(10px)'
              }}
            />
            <button 
              className="btn rounded-pill px-4 fw-bold" 
              type="submit"
              style={{
                background: '#FFD700',
                color: '#FF6200',
                border: '2px solid #FFD700',
                boxShadow: '0 4px 15px rgba(255,215,0,0.6)'
              }}
            >
              ¡Buscar!
            </button>
          </form>
        </div>
      </div>
    </nav>

  )
}

export default Header