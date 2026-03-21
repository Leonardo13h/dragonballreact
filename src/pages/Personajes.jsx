import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const API = "https://dragonball-api.com/api/characters?page=1&limit=100";

const Personajes = () => {
  
  const [datos, setDatos] = useState([]); //para los datos
  const [loading, setLoading] = useState(true); //para la carga
  const [error, setError] = useState(null); //para el error

  const getDatos = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      setDatos(data.items);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    getDatos();
  }, []);
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Cargando Personajes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-5 text-danger">
        <h4>Error al cargar los Personajes</h4>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="container">
      {/* zona de renderizado*/}
      <h4 className="text-center py-5">
        {datos.length} Personajes de Dragon ball
        
      </h4>
      <div className="row">
  {datos.map((item, index) => (

    


    
    <div key={index} className="col-sm-6 col-md-4 col-lg-3 col-xl-2 mb-5">
      <div 
        className="card h-100 position-relative overflow-hidden dragon-card"
        onMouseEnter={(e) => e.currentTarget.classList.add('card-hover')}
        onMouseLeave={(e) => e.currentTarget.classList.remove('card-hover')}
      >
        {/* Header con imagen */}
        <div className="card-header p-0 position-relative overflow-hidden">
          <img 
            src={item.image} 
            alt={item.name}
            className="dragon-img" 
            width={175} height={300}
          />
          <div className="energy-overlay" />
        </div>

        {/* Body */}
        <div className="card-body text-center py-4">
          <h3 className="card-title fw-bold mb-3 text-gold dragon-energy-glow">
            {item.name}
          </h3>

          <div className="text-warning mb-3">
            <h5 className="fw-bold mb-2 ki-power dragon-energy-glow">
              💥 KI: {item.ki.toLocaleString()}
            </h5>
            <h5 className="fw-bold race-tag">
              🧬 {item.race}
            </h5>
          </div>
        </div>

        {/* Footer botones */}
        <div className="card-footer bg-transparent border-0 pt-0">
          <div className="d-flex gap-2 justify-content-center">
            <button
              type="button"
              className="btn btn-outline-info btn-sm px-4 py-2 fw-bold rounded-pill modal-btn"
              data-bs-toggle="modal" 
              data-bs-target="#exampleModal"
            >
              👁️ Modal
            </button>
            
            <Link 
              to={`/detallepersonajes/${item.id}/${item.name}`}
              className="btn btn-outline-warning btn-sm px-4 py-2 fw-bold rounded-pill detail-btn"
            >
              ⚡ Detalle
            </Link>
          </div>
        </div>
      </div>




      
<div>
  {/* Button trigger modal */}
  
  {/* Modal */}
  <div className="modal fade" id="exampleModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        <div className="modal-header">
          <h1 className="modal-title fs-5" id="exampleModalLabel">Informacion completa</h1>
          <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
        </div>
        <div className="modal-body">
          <div className="row">

            <div className="col-md-4">
              <img src={item.image} alt={item.name} className="img-fluid" />
            </div>
            <div className="col-md-8">

              <h3>{item.id}</h3>
              <h3>{item.name}</h3>
              <h3>{item.ki}</h3>
              <h3>{item.maxKi}</h3>
              <h3>{item.race}</h3>
              <h3>{item.gender}</h3>
              <p>{item.description}</p>
              
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
        </div>
      </div>
    </div>
  </div>
</div>






    </div>
    
  ))}
</div>
</div>

  );
};

export default Personajes; 
