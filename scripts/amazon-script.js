import { contenidoProductos } from "../data/data.js";
import { realizarBusqueda, botonBuscar, valorBusqueda} from "./utils.js/busqueda.js";
import { productosCarrito } from "./carrito.js";

// Div donde se dibujar los productos
const productos = document.querySelector('.productos');


/*
Dibujar el contenido en la pagina
*/
function mostrarContenido(arreglo){
    productos.innerHTML = '';

    arreglo.forEach(element => {
        let listProductos = document.createElement('div')
        listProductos.classList.add('contenedorProducto');
        listProductos.dataset.id = element.id;

        let imagen = document.createElement('img');
        imagen.src = element.foto;
        imagen.classList.add('fotoProducto');

        let parrafo = document.createElement('p');
        parrafo.textContent = element.nombre.toUpperCase();
        parrafo.classList.add('nombre');

        let precio = document.createElement('p');
        precio.textContent = `${element.precio}`;
        precio.classList.add('precio');

        let cantidad =document.createElement('input');
        cantidad.type = 'number';
        cantidad.min = 1;
        cantidad.classList.add('cantidadLista');
        cantidad.value = 1;

        let boton = document.createElement('button');
        boton.classList.add('añadirAlCarrito');
        boton.textContent = 'Añadir al carrito';

        listProductos.append(imagen,parrafo,precio,cantidad,boton);
        productos.appendChild(listProductos);
    });
}
mostrarContenido(contenidoProductos);

/*
Buscar un producto en la barra de busqueda y mostrarlo
*/
function buscarProducto(){
    let resultadoBusqueda = realizarBusqueda(contenidoProductos);
    if(resultadoBusqueda.length > 0){
        mostrarContenido(resultadoBusqueda)
    }else{
        productos.innerHTML = 'NO SE PUDIERON ENCONTRAR COINCIDENCIAS';
    };
};
botonBuscar.addEventListener('click', buscarProducto);

valorBusqueda.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){buscarProducto()};
})