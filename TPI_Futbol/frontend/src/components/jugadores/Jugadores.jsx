import React, {useEffect, useState} from "react";
import JugadoresBuscar from "./JugadoresBuscar";
import JugadoresRegistro from "./JugadoresRegistro";
import JugadoresListado from "./JugadoresListado";
import {jugadoresService} from "../../services/jugadores.service";
import {equiposService} from "../../services/equipos.service";
import modalDialogService from "../../services/modalDialog.service";
import moment from "moment";

function Jugadores() {
  const TituloAccionABMC = {
    A: "(Agregar)",
    B: "(Eliminar)",
    M: "(Modificar)",
    C: "(Consultar)",
    L: "(Listado)",
  };
  const [AccionABMC, setAccionABMC] = useState("L");

  const [Nombre, setNombre] = useState("");
  
  const [Items, setItems] = useState(null);
  const [Item, setItem] = useState(null); // usado en BuscarporId (Modificar, Consultar)
  const [Equipos, setEquipos] = useState(null); // usado en R

  useEffect(() => {
    async function BuscarEquipos(){
      let data = await equiposService.Buscar();
      setEquipos(data);
    }
    BuscarEquipos();
  }, []);

  async function Buscar() {
    let data = await jugadoresService.Buscar(Nombre);
    setItems(data);
  }

  async function BuscarPorId(item, accionABMC){
    const data = await jugadoresService.BuscarPorId(item);
    setItem(data);
    setAccionABMC(accionABMC);
  }

  function Consultar(item) {
    BuscarPorId(item, "C"); // paso la accionABMC pq es asincrono la busqueda y luego de ejecutarse quiero cambiar el estado accionABMC
  }

  function Modificar(item) {
    BuscarPorId(item, "M");
  }

  async function Eliminar(item) {
    const resp = window.confirm(
      "Está seguro de eliminar el registro?"
    );
    if (resp) {
      await jugadoresService.Eliminar(item);
      await Buscar();
    }
  }

  function Agregar() {
    setAccionABMC("A");
  
    setItem({
      id_jugador: 0,
      nombre: null,
      apellido: null,
      nacionlidad: null,
      fecha_nacimiento: moment(new Date()).format("DD/MM/YYYY"),
      dorsal: null,
      equipo: null,
  });}

  async function Grabar(item) {
    // agregar o modificar
    try {
      await jugadoresService.Grabar(item);
    }
    catch (error) {
      alert(error?.response?.message ?? error.toString());
      return;
    }
    await Buscar();
    Volver();

    setTimeout(() => {
      modalDialogService.Alert( 
        "Registro " +
            (AccionABMC === "A" ? "agregado" : "modificado") +
            " correctamente."
        );
    }, 0);
  }

  function Volver() {
    setAccionABMC("L");
  }

  return (
      <div>
        <div className="tituloPagina">
        Jugadores <small>{TituloAccionABMC[AccionABMC]}</small>
        </div>
        {AccionABMC === "L" && <JugadoresBuscar
          Nombre={Nombre}
          setNombre={setNombre}
          Buscar={Buscar}
          Agregar={Agregar}
        />}
        {AccionABMC === "L" && Items?.length > 0 && (<JugadoresListado
                Items={Items}
                Consultar={Consultar}
                Modificar={Modificar}
                Eliminar={Eliminar}
                Equipos={Equipos}
            />)}
        
        {AccionABMC === "L" && Items?.length === 0 && <div className="alert alert-info mensajesAlert">
                <i className="fa fa-exclamation-sign"></i>
                    No se encontraron registros...
                </div>
        }

        {AccionABMC !== "L" && <JugadoresRegistro
          Item={Item}
          Grabar={Grabar}
          Volver={Volver}
          AccionABMC={AccionABMC}
          Equipos={Equipos}

          />}

      </div>
  );  
}

export { Jugadores};