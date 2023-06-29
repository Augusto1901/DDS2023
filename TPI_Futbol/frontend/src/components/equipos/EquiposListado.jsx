import React from "react";
import moment from "moment";

export default function EstadiosListado({
  Items,
  Consultar,
  Modificar,
  Eliminar,
  Estadios,
  Presidentes,
}) {
  return (
    <div className="table-responsive">
      <table className="table table-hover table-sm table-bordered table-striped">
        <thead>
          <tr>
            <th className="text-center">Nombre</th>
            <th className="text-center">Pais</th>
            <th className="text-center">Fecha Fundacion</th>
            <th className="text-center">Titulos</th>
            <th className="text-center">Presidente</th>
            <th className="text-center">Estadio</th>
            <th className="text-center text-nowrap">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {Items &&
            Items.map((Item) => (
              <tr key={Item.id_equipo}>
                <td>{Item.nombre}</td>
                <td className="text-end">{Item.pais}</td>
                <td className="text-end">{moment(Item.fundacion,"YYYY/MM/DD").format("DD/MM/YYYY")}</td>  
                <td className="text-end">{Item.titulos}</td> 
                <td className="text-end">
                  {Presidentes.map((presidente) => (presidente.id_presidente === Item.presidente ? presidente.nombre : ""))}
                </td>  
                <td className="text-end">
                  {Estadios.map((estadio) => (estadio.id_estadio === Item.estadio ? estadio.nombre : ""))}
                </td>
                <td className="text-center text-nowrap">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    title="Consultar"
                    onClick={() => Consultar(Item)}
                  >
                    <i className="fa fa-eye"></i>
                  </button>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    title="Modificar"
                    onClick={() => Modificar(Item)}
                  >
                    <i className="fa fa-pencil"></i>
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    title="Eliminar"
                    onClick={() => Eliminar(Item)}
                  >
                    <i className="fa fa-trash"></i>
                  </button>

                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}