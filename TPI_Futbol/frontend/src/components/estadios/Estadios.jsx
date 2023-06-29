import React, { useEffect, useState } from 'react';
import EstadiosBuscar from './EstadiosBuscar';
import EstadiosListado from './EstadiosListado';
import EstadiosRegistro from './EstadiosRegistro';
import { estadiosService } from '../../services/estadios.service';
import moment from "moment"
//import { Modal } from 'react-bootstrap';
import modalDialogService from '../../services/modalDialog.service';
//import { set } from 'react-hook-form';

function Estadios() {
  const TituloAccionABMC = {
    A: "(Agregar)",
    B: "(Eliminar)",
    M: "(Modificar)",
    C: "(Consultar)",
    L: "(Listado)"
  };
  const [AccionABMC, setAccionABMC] = useState("L");

  const [nombre, setNombre] = useState("");

  const [Items, setItems] = useState(null);

  const [Item, setItem] = useState(null); // usado en BuscarporId (Modificar, Consultar)

  const [Estadios, setEstadios] = useState(null);

  // cargar al "montar" el componente, solo la primera vez 
  useEffect(() => {
    async function BuscarEstadios() {
      // buscamos los Estadios
      let data = await estadiosService.Buscar();
      setEstadios(data);
    }
    BuscarEstadios();
  }, []);


  // Función Buscar: realiza la búsqueda de Estadios según el nombre
  async function Buscar() {
    
    modalDialogService.BloquearPantalla(true);

    let data = await estadiosService.Buscar(nombre);
    modalDialogService.BloquearPantalla(false);
    setItems(data);
    
   }


  // BuscarPorId: busca un jugador por su id
  async function BuscarPorId(item, accionABMC) {
    const data = await estadiosService.BuscarPorId(item);
    setItem(data);
    setAccionABMC(accionABMC);
  }

  async function Eliminar(item) {
    const resp = window.confirm(
        "Está seguro de eliminar el registro?"
    );
    if (resp) {
        await estadiosService.Eliminar(item);
        await Buscar();
    }
}


  function Consultar(item) {
    BuscarPorId(item, "C"); // paso la accionABMC pq es asincrono la busqueda y luego de ejecutarse quiero cambiar el estado accionABMC
  }

  function Modificar(item) {
    BuscarPorId(item, "M"); // paso la accionABMC pq es asincrono la busqueda y luego de ejecutarse quiero cambiar el estado accionABMC
  }

  function Agregar() {
    setAccionABMC("A");
    setItem({
      id_estadio: 0,
      nombre: null,
      capacidad: null,
      fecha_inauguracion: moment(new Date()).format("DD/MM/YYYY"),   
    });
  }


  async function Grabar(item) {
    // agregar o modificar


    try
    {
      await estadiosService.Grabar(item);
    }
    catch (error)
    {
      modalDialogService.Alert(error?.response?.data?.message ?? error.toString())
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
        Estadios <small>{TituloAccionABMC[AccionABMC]}</small>
      </div>

      {AccionABMC === "L" && <EstadiosBuscar
        nombre={nombre}
        setNombre={setNombre}
        Buscar={Buscar}
        Agregar={Agregar}
      />}

      {AccionABMC === "L" && Estadios?.length > 0 && (<EstadiosListado
        {...{
          Items,
          Consultar,
          Modificar,
          Eliminar,
        }}
      />)}

      {AccionABMC === "L" && Items?.length === 0 && <div className="alert alert-info mensajesAlert">
        <i className="fa fa-exclamation-sign"></i>
        No se encontraron registros...
      </div>
      } 


      {/* Formulario de alta/modificacion/consulta */}
      {AccionABMC !== "L" && (
        <EstadiosRegistro{
          ...{AccionABMC, Estadios, Item, Volver, Grabar}}
      />
      )}
    </div>
  );
}

export { Estadios };