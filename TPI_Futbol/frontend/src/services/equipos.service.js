import httpService from "./http.service";
import {config} from "../config";

const urlResource = config.urlResourceEquipos;


async function Buscar(nombre) {
    const resp = await httpService.get(urlResource, {
        params: {nombre},
    });
    console.log(resp.data);
    return resp.data;
}


async function BuscarPorId(item) {
    const resp = await httpService.get(urlResource + "/" + item.id_equipo);
    return resp.data;
}

async function Eliminar(item) {
    await httpService.delete(urlResource + "/" + item.id_equipo);
}

async function Grabar(item) {
    if (item.id_equipo === 0) {
        await httpService.post(urlResource, item);
    } else {
        await httpService.put(urlResource + "/" + item.id_equipo, item);
    }
}

export const equiposService = {
    Buscar, BuscarPorId, Grabar, Eliminar
};
