export const valorBusqueda = document.querySelector('.buscarTexto');
export const botonBuscar = document.querySelector('.botonBuscar');


export function realizarBusqueda(arreglo){
    let valoresCoincidentes = arreglo.filter((elemento) =>{
        return elemento.nombre.toLowerCase().includes(valorBusqueda.value.toLowerCase());
    });
    return valoresCoincidentes;
}