import React from "react";
import { useEffect, useState } from "react";

const API = "https://dragonball-api.com/api/transformations?page=1&limit=100";

const Transformaciones = () => {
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

      setDatos(data);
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
        <p>Cargando Transformaciones...</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Cargando ...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-5 text-danger">
        <h4>Error al cargar las transformaciones</h4>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h4 className="text-center py-4">Transformaciones</h4>
      <table className="table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Nombre</th>
            <th>Kai</th>
            <th>Imagen</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((item) => (
            <>
              <tr>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.ki}</td>
                <td>
                  <img
                    src={item.image}
                    alt={item.name}
                    width={100}
                    title={item.name}
                  />
                </td>
                <td>
                  <button
                    className="btn btn-info"
                    data-bs-toggle="modal"
                    data-bs-target={`#${item.id}`}
                  >
                    Modal
                  </button>
                </td>
              </tr>

              <div>
                {/* Modal */}
                <div
                  className="modal fade"
                  id={item.id}
                  tabIndex={-1}
                  aria-labelledby="exampleModalLabel"
                  aria-hidden="true"
                >
                  <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h1 className="modal-title fs-5" id="exampleModalLabel">
                          Modal de personaje
                        </h1>
                        <button
                          type="button"
                          className="btn-close"
                          data-bs-dismiss="modal"
                          aria-label="Close"
                        />
                      </div>
                      <div className="modal-body">

                        <div className="row">
                          <div className="col-md-6" >
                            <img src={item.image} alt={item.name} className="img-fluid" />
                          </div>
                          <div className="col-md-6">
                            <h3 className="text-center">{item.name}</h3>
                            <h3 className="text-center">{item.ki}</h3>
                          </div>


                        </div>
                      </div>
                      <div className="modal-footer">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          data-bs-dismiss="modal"
                        >
                          Cerrar
                        </button>
                        
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ))}
        </tbody>
        <tfoot></tfoot>
      </table>
    </div>
  );
};

export default Transformaciones;
