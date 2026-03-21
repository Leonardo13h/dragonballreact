import React from "react";
import { useEffect, useState } from "react";


const API = "https://dragonball-api.com/api/planets?page=1&limit=100";

const Planetas = () => {
  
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
        <p>Cargando Planetas...</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Cargando Planetas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-5 text-danger">
        <h4>Error al cargar los Planetas</h4>
        <p>{error}</p>
      </div>
    );
  }
  return <div className="text-center py-4 h4">Planetas</div>;
};

export default Planetas;
