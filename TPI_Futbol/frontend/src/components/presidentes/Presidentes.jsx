import React, { useEffect, useState } from 'react';
import moment from "moment"
import PresidentesBuscar from './PresidentesBuscar';
import PresidentesListado from './PresidentesListado';
import PresidentesRegistro from './PresidentesRegistro';
import { presidentesService } from '../../services/presidentes.service';
//import { Modal } from 'react-bootstrap';
import modalDialogService from '../../services/modalDialog.service';
//import { set } from 'react-hook-form';

function Presidentes() {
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

  const [Presidentes, setPresidentes] = useState(null);

  // cargar al "montar" el componente, solo la primera vez 
  useEffect(() => {
    async function BuscarPresidentes() {
      // buscamos los Presidentes
      let data = await presidentesService.Buscar();
      setPresidentes(data);
    }
    BuscarPresidentes();
  }, []);


  // Función Buscar: realiza la búsqueda de presidentes según el nombre
  async function Buscar() {
    
    modalDialogService.BloquearPantalla(true);

    let data = await presidentesService.Buscar(nombre);
    modalDialogService.BloquearPantalla(false);
    setItems(data);
    
   }


  // BuscarPorId: busca un jugador por su id
  async function BuscarPorId(item, accionABMC) {
    const data = await presidentesService.BuscarPorId(item);
    setItem(data);
    setAccionABMC(accionABMC);
  }

  async function Eliminar(item) {
    const resp = window.confirm(
        "Está seguro de eliminar el registro?"
    );
    if (resp) {
        await presidentesService.Eliminar(item);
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
      id_presidente: 0,
      nombre: null,
      fecha_nacimiento: moment(new Date()).format("DD/MM/YYYY"),
      nacionalidad: null,
      fecha_inicio_gestion: moment(new Date()).format("DD/MM/YYYY"),
    });
  }


  async function Grabar(item) {
    // agregar o modificar
    try
    {
      await presidentesService.Grabar(item);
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
        Presidentes <small>{TituloAccionABMC[AccionABMC]}</small>
      </div>

      {AccionABMC === "L" && <PresidentesBuscar
        nombre={nombre}
        setNombre={setNombre}
        Buscar={Buscar}
        Agregar={Agregar}
      />}

      {AccionABMC === "L" && Presidentes?.length > 0 && <PresidentesListado
        {...{
          Items,
          Consultar,
          Modificar,
            Eliminar,
        }}
      />}

      {AccionABMC === "L" && Items?.length === 0 && <div className="alert alert-info mensajesAlert">
        <i className="fa fa-exclamation-sign"></i>
        No se encontraron registros...
      </div>
      } 


      {/* Formulario de alta/modificacion/consulta */}
      {AccionABMC !== "L" && (
        <PresidentesRegistro{
          ...{AccionABMC, Presidentes, Item, Volver, Grabar}}
      />
      )}
    </div>
  );
}

export { Presidentes };
