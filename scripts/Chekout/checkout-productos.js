import { calcularVenta } from "./checkout-precios.js";
import { borrarProducto } from "./chekout-carrito.js";

const contenedor = document.querySelector('.contenedorProductos');
let productosCarrito = JSON.parse(localStorage.getItem('carritoGuardado')) ||[];
const botonBorrarCache = document.querySelector('.borrarCache');
const botonRegresar = document.querySelector('.regresar');

// fechas
const hoy = dayjs();
const fechaEntrega = hoy.add(7,'days');
console.log(fechaEntrega.format('dddd, MMM, D'));


botonBorrarCache.addEventListener('click', ()=>{
    localStorage.removeItem('carritoGuardado');
    window.location.href = 'amazon.html';
});

botonRegresar.addEventListener('click', ()=>{
    window.location.href = 'amazon.html';
});


export function mostrarProductos(arreglo){
    console.log(productosCarrito);
    contenedor.innerHTML = '';

    if(arreglo.length === 0){
        let mensajeVacio = document.createElement('p');
        mensajeVacio.textContent = 'EL CARRITO ESTA VACIO';
        contenedor.appendChild(mensajeVacio);
        return;
    }

    const hoy = dayjs();

    arreglo.forEach(producto => {
        let divProducto = document.createElement('div');
        divProducto.classList.add('contenedorIndividual');

        let formulario = document.createElement('form');
        formulario.id = 'listaProductos';

        let divCabecera = document.createElement('div');
        divCabecera.classList.add('contenedorCabecera');

        let diaDeHoy = document.createElement('p');
        diaDeHoy.classList.add('diaDeHoyTexto');
        diaDeHoy.textContent = `Fecha de envio ${hoy.format('D dddd MMM')}`;

        divCabecera.appendChild(diaDeHoy);

        
        // el formulario de las bolitas estas

        let formularioEnvio = crearLosChecks(producto.id);

        // boton de borrar

        let botonBorrar = document.createElement('button');
        botonBorrar.classList.add('eliminarDelCarrito');
        botonBorrar.textContent = 'Quitar del carrito';


        let imagen = document.createElement('img');
        imagen.src = producto.foto;
        imagen.classList.add('fotoProducto');

        let divInformacion = document.createElement('div');
        divInformacion.classList.add('contenedorInformacion');
        divInformacion.dataset.id = producto.id;

        let nombre = document.createElement('p');
        nombre.textContent = producto.nombre.toUpperCase();
        nombre.classList.add('nombre');

        let precio = document.createElement('p');
        precio.textContent = producto.precio;
        precio.classList.add('precio');

        let cantidad = document.createElement('input');
        cantidad.type = 'number';
        cantidad.value = producto.cantidad;
        cantidad.min = '1';
        cantidad.classList.add('cantidadVariable');

        divInformacion.append(nombre, precio, cantidad, botonBorrar);
        divProducto.append(divCabecera, imagen, divInformacion,formularioEnvio);
        contenedor.appendChild(divProducto);
    });
}

contenedor.addEventListener('click', (e)=>{
    if(e.target.classList.contains('eliminarDelCarrito')){
        productosCarrito = JSON.parse(localStorage.getItem('carritoGuardado')) || [];
        borrarProducto(
            e.target.parentElement.dataset.id,
            productosCarrito,
            mostrarProductos
        );
        calcularVenta();
    }
});


function crearLosChecks(id){
    let divBolitas = document.createElement('div');
    divBolitas.classList.add('divOpcionesDePago')

    const fechaEntregaUno = hoy.add(1,'days');
    const fechaEntregaDos = hoy.add(7,'days');
    const fechaEntregaTres = hoy.add(14, 'days');

    let opciones =[
        {
            nombre: 'Envio Normal',
            fecha : fechaEntregaTres.format('D dddd MMM'),
            valor: 1,
            precio : 0
        },
        {
            nombre: 'Envio Eficiente',
            fecha : fechaEntregaDos.format('D dddd MMM'),
            valor: 2,
            precio: 5000
        },
        {
            nombre: 'Envio Prioridad',
            fecha : fechaEntregaUno.format('D dddd MMM'),
            valor: 3,
            precio: 10000
        }
    ];

    opciones.forEach((opcion, index) =>{
        let label = document.createElement('label');
        let radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = id;
        radio.value = opcion.valor;

        if(index === 0){
            radio.checked = true;
        }

        let valorEnvio = opcion.precio === 0 ? 'Gratis' : opcion.precio;

        label.append(radio,`${opcion.nombre}, llega ${opcion.fecha}`);
        label.append(document.createElement('br'));
        label.append(` envio ${valorEnvio}`);
        divBolitas.append(label);
    })
   return divBolitas;
}