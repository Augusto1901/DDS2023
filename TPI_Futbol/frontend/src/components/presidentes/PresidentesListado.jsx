import React from "react";
import moment from "moment";

export default function PresidentesListado({
  Items,
  Consultar,
  Modificar,
  Eliminar,
}) {
  return (
    <div className="table-responsive">
      <table className="table table-hover table-sm table-bordered table-striped">
        <thead>
          <tr>
            <th className="text-center">Nombre</th>
            <th className="text-center">Fecha de Nacimiento</th>
            <th className="text-center">Nacionalidad</th>
            <th className="text-center">Fecha Inicio Gestion</th>
            <th className="text-center text-nowrap">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {Items &&
            Items.map((Item) => (
              <tr key={Item.id_presidente}>
                <td>{Item.nombre}</td>
                <td className="text-end">{moment(Item.fecha_nacimiento, "YYYY/MM/DD").format("DD/MM/YYYY")}</td>
                <td className="text-end">{Item.nacionalidad}</td>
                <td className="text-end">{moment(Item.fecha_inicio_gestion, "YYYY/MM/DD").format("DD/MM/YYYY")}</td>              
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
