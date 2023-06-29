import {config} from "../config";
import httpService from "./http.service";

const urlResource = config.urlResourceEstadios;

// obtener los jugadores por nombre

async function Buscar(nombre) {
    const resp = await httpService.get(urlResource, {
        params: {nombre},
    });
    console.log(resp.data);
    return resp.data;
}

async function BuscarPorId(item) {
    const resp = await httpService.get(urlResource + "/" + item.id_estadio);
    return resp.data;
}

async function Eliminar(item) {
    await httpService.delete(urlResource + "/" + item.id_estadio);
}

async function Grabar(item) {
    if (item.id_estadio === 0) {
        await httpService.post(urlResource, item);
    } else {
        await httpService.put(urlResource + "/" + item.id_estadio, item);
    }
}

export const estadiosService = {
    Buscar, BuscarPorId, Grabar, Eliminar
};
