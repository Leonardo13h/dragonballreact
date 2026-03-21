import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from "react";
const API = "https://dragonball-api.com/api/characters";

const DetallePersonaje = () => {

    const params = useParams()
    const id = params.id;
    const nombre = params.nombre;

     const [datos, setDatos] = useState([]); //para los datos
  const [loading, setLoading] = useState(true); //para la carga
  const [error, setError] = useState(null); //para el error

    const getDatos = async () => {
        try {
          const response = await fetch(`${API}/${id}`);
    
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
    <div className='container'>

        <h3 className='text-center py-4'>Detalle del personaje {nombre}</h3>
    </div>
  )

  
}

export default DetallePersonaje