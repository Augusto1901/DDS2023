import React, {useState, useEffect} from "react";
import EquiposBuscar from "./EquiposBuscar";
import EquiposRegistro from "./EquiposRegistro";
import EquiposListado from "./EquiposListado";
import {equiposService} from "../../services/equipos.service";
import {presidentesService} from "../../services/presidentes.service";
import {estadiosService} from "../../services/estadios.service";
import modalDialogService from "../../services/modalDialog.service";
import moment from "moment";


function Equipos() {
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
      const [Presidentes, setPresidentes] = useState(null); // usado en Resgistr
      const [Estadios, setEstadios] = useState(null); // usado en R

    useEffect(() => {
        async function BuscarPresidentes(){
            let data = await presidentesService.Buscar();
            setPresidentes(data);
        }
        BuscarPresidentes();
    }, []);

    useEffect(() => {
        async function BuscarEstadios(){
            let data = await estadiosService.Buscar();
            setEstadios(data);
        }
        BuscarEstadios();
    }, []);

    async function Buscar() {
        let data = await equiposService.Buscar(Nombre);
        setItems(data);
    }

    async function BuscarPorId(item, accionABMC){
        const data = await equiposService.BuscarPorId(item);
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
            await equiposService.Eliminar(item);
            await Buscar();
        }
    }

    function Agregar() {
        setAccionABMC("A");
        setItem({
            id_equipo: 0,
            nombre: null,
            fundacion: moment(new Date()).format("DD/MM/YYYY"),
            pais : null,
            titulos: null,
            estadio: null,
            presidente: null,
        });
    }

    async function Grabar(item) {
         // agregar o modificar
        try
        {
            await equiposService.Grabar(item);
        }
        catch (error)
        {
            alert(error?.response?.data?.message ?? error.toString())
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

    
    // Volver/Cancelar desde Agregar/Modificar/Consultar
    function Volver() {
    setAccionABMC("L");
    }

    return (
        <div>
            <div className="tituloPagina">
            Equipos <small>{TituloAccionABMC[AccionABMC]}</small>
            </div>
            {AccionABMC === "L" && <EquiposBuscar
                Nombre={Nombre}
                setNombre={setNombre}
                Buscar={Buscar}
                Agregar={Agregar}
            />}
            {AccionABMC === "L" && Items?.length > 0 && (<EquiposListado
                Items={Items}
                Consultar={Consultar}
                Modificar={Modificar}
                Eliminar={Eliminar}
                Estadios={Estadios}
                Presidentes={Presidentes}
            />)}

            {AccionABMC === "L" && Items?.length === 0 && <div className="alert alert-info mensajesAlert">
                <i className="fa fa-exclamation-sign"></i>
                    No se encontraron registros...
                </div>
            }

            {AccionABMC !== "L" && <EquiposRegistro
                Item={Item}
                Grabar={Grabar}
                Volver={Volver}
                AccionABMC={AccionABMC}
                Presidentes={Presidentes}
                Estadios={Estadios}
            />}
        </div>
    );
}

export { Equipos};