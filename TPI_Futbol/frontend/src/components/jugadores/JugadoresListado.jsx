import React from "react";
import moment from "moment";

export default function JugadoresListado({
  Items,
  Consultar,
  Modificar,
  Eliminar,
  Equipos
}) {
  return (
    <div className="table-responsive">
      <table className="table table-hover table-sm table-bordered table-striped">
        <thead>
          <tr>
            <th className="text-center">Nombre</th>
            <th className="text-center">Apellido</th>
            <th className="text-center">Fecha de Nacimiento</th>
            <th className="text-center">Nacionalidad</th>
            <th className="text-center">Dorsal</th>
            <th className="text-center">Equipo</th>
            <th className="text-center text-nowrap">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {Items &&
            Items.map((Item) => (
              <tr key={Item.id_jugador}>
                <td>{Item.nombre}</td>
                <td className="text-end">{Item.apellido}</td>
                <td className="text-end">{moment(Item.fecha_nacimiento, "YYYY/MM/DD").format("DD/MM/YYYY")}</td>
                <td className="text-end">{Item.nacionalidad}</td>
                <td className="text-end">{Item.dorsal}</td>
                <td className="text-end">
                  {Equipos.map((equipo) => (equipo.id_equipo === Item.equipo ? equipo.nombre : ""))}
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
