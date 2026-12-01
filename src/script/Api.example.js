//API
const urlBase = "https://www.omdbapi.com/?apikey=TU_CLAVE";

export let api = `${urlBase}&type=movie`;

export function cambiarTipo(tipo) {
    api = `${urlBase}&type=${encodeURIComponent(tipo)}`;
}
