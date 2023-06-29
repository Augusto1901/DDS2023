

import {config} from "../config";
import httpService from "./http.service";
    //import httpService from "./http.service";

    const urlResource = config.urlResourcePresidentes;

    // obtener los presidentes por nombre

    async function Buscar(nombre) {
        const resp = await httpService.get(urlResource, {
            params: {nombre},
        });
        console.log(resp.data);
        return resp.data;
    }

    async function BuscarPorId(item) {
        const resp = await httpService.get(urlResource + "/" + item.id_presidente);
        return resp.data;
    }

    async function Eliminar(item) {
        await httpService.delete(urlResource + "/" + item.id_presidente);
    }

    async function Grabar(item) {
        if (item.id_presidente === 0) {
            await httpService.post(urlResource, item);
        } else {
            await httpService.put(urlResource + "/" + item.id_presidente, item);
        }
    }

    export const presidentesService = {
        Buscar, BuscarPorId, Grabar, Eliminar
    };
