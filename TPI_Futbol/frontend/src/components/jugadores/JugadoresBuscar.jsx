import React from "react";

export default function JugadoresBuscar({ nombre, setNombre, Buscar, Agregar }) {
  return (
    <form name="FormBusqueda" onSubmit={(e) => e.preventDefault()}>
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-4 col-md-3 offset-md-2">
            <label className="col-form-label">Nombre</label>
          </div>
          <div className="col-sm-8 col-md-4">
            <input
              type="text"
              className="form-control"
              onChange={(e) => setNombre(e.target.value)}
              value={nombre}
              maxLength={55}
              autoFocus
            />
          </div>
        </div>
          <hr />

          {/* Botones */}
          <div className="row">
            <div className="col text-center botones">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => Buscar(1) }
              >
                <i className="fas fa-search"></i> Buscar
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => Agregar() }
              >
                <i className="fas fa-plus"></i> Agregar
              </button>
            </div>
          </div>     
      </div>
    </form>
  );
}