/* 
    Constantes
*/

const productos = document.querySelector('.productos');
let cantidadCarrito = document.querySelector('.cantidadCarrito');
const botonCarrito = document.querySelector('.botonCarritoDeCompras');
const contenedorCarrito = document.querySelector('.contenedorCarrito');
const productosCarrito = [];


function mostrarContenido(arreglo){
    productos.innerHTML = '';

    arreglo.forEach(element => {
        let listProductos = document.createElement('div')
        listProductos.classList.add('contenedorProducto')

        let imagen = document.createElement('img');
        imagen.src = element.foto;
        imagen.classList.add('fotoProducto');

        let parrafo = document.createElement('p');
        parrafo.textContent = element.nombre.toUpperCase();
        parrafo.classList.add('nombre');

        let precio = document.createElement('p');
        precio.textContent = `${element.precio.toLocaleString('es-CO')}`;
        precio.classList.add('precio');

        let cantidad =document.createElement('input');
        cantidad.type = 'number';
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


