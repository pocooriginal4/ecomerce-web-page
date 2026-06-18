import { opcionesDeEnvio } from "./chekout-carrito.js";
const contenedorPrecios = document.querySelector('.contenedorPrecios');
let reciboDeProductos = {};



document.addEventListener('change', (e)=>{
    if(e.target.classList.contains('cantidadVariable')){
        actualizarCantidadCarrito(e.target);
    }

    calcularVenta();
})


function actualizarCantidadCarrito(input){
    let productoHTML = input.closest('.contenedorInformacion');
    let idProducto = productoHTML.dataset.id;
    let cantidadNueva = Number(input.value);
    let carrito = JSON.parse(localStorage.getItem('carritoGuardado')) || [];
    let producto = carrito.find(p => String(p.id) === String(idProducto));

    if(producto){
        producto.cantidad = cantidadNueva;
    }
    
    localStorage.setItem(
        'carritoGuardado',
        JSON.stringify(carrito)
    );
}

export function calcularVenta(){
    let productosCarrito = JSON.parse(localStorage.getItem('carritoGuardado')) ||[];

    let compraFinal = [];
    let valorEnvio = 0;
    let cantidades = document.querySelectorAll('.cantidadVariable');

    productosCarrito.forEach((producto, index) => {
        let seleccionado = Number(document.querySelector(`input[name ="${producto.id}"]:checked`).value);

        let opcionEnvio =opcionesDeEnvio.find(p => p.id === seleccionado);

        let cantidadActual = Number(cantidades[index].value);
        console.log(`la cantidad variable ${cantidades}`);
        console.log(`cantidad actual osea en orden ${cantidadActual}`);

        let compra = {
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            precioEnvio: opcionEnvio.precio,
            cantidad: cantidadActual
        }
        valorEnvio += opcionEnvio.precio;
        compraFinal.push(compra);
    })

    reciboDeProductos = compraFinal;

    let totalProductos = compraFinal.reduce((acumulador, producto)=>{
        let subtotal = (producto.precio * producto.cantidad);
        return acumulador + subtotal;
    },0);
    
    dibujarPrecios(compraFinal, totalProductos, valorEnvio);
    localStorage.setItem('reciboCompras',JSON.stringify(reciboDeProductos));
}

function dibujarPrecios(productos, subtotal, valorEnvio){
    contenedorPrecios.innerHTML = ''

    if(productos.length === 0){
        return
    }

    let divRecibo = document.createElement('div');
    divRecibo.classList.add('divRecibo');
    
    let cantidadItems = document.createElement('p');
    cantidadItems.textContent = `Productos (${productos.length})`;

    let valorItem = document.createElement('p');
    valorItem.textContent = `$${subtotal}`;
    document.createElement('br')

    let textoEnvio = document.createElement('p');
    textoEnvio.textContent = 'Envios e impuestos';

    let textoValorEnvio = document.createElement('p');
    textoValorEnvio.textContent = `$${valorEnvio}`;
    document.createElement('br')

    let textoTotal = document.createElement('p');
    textoTotal.textContent = 'TOTAL';

    let textoValorTotal = document.createElement('p');
    textoValorTotal.textContent =`$${subtotal + valorEnvio}`;

    divRecibo.append(cantidadItems,valorItem,textoEnvio,textoValorEnvio,textoTotal,textoValorTotal)

    let botonComprar = document.createElement('button');
    botonComprar.textContent = 'COMPRAR';
    botonComprar.classList.add('botonComprar');

    contenedorPrecios.append(divRecibo, botonComprar);
}