const valorBusqueda = document.querySelector('.buscarTexto');
const botonBuscar = document.querySelector('.botonBuscar');

function realizarBusqueda(){
    let valoresCoincidentes = contenidoProductos.filter((elemento) =>{
        return elemento.nombre.includes(valorBusqueda.value.toLowerCase());
    });

    if(valoresCoincidentes.length > 0){
        mostrarContenido(valoresCoincidentes);
    } else{
        productos.innerHTML = 'No se pudieron encontrar coincidencias'
    }
}


botonBuscar.addEventListener('click', ()=>{
    realizarBusqueda();
});

valorBusqueda.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){realizarBusqueda()};
});