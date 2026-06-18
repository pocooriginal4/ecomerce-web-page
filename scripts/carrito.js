
export const productosCarrito = 
    JSON.parse(localStorage.getItem('carritoGuardado')) || [];

const contenedorCarrito = document.querySelector('.contenedorCarrito');
let cantidadCarrito = document.querySelector('.cantidadCarrito');
const botonCarrito = document.querySelector('.botonCarritoDeCompras');



actualizarCarrito();
calcularCantidadCarrito();
carritoVacio();


/* 
Añadir al carrito
*/


export function añadirAlCarrito(objeto){
    const nombreObjeto = objeto.querySelector('.nombre').textContent;
    const precioObjeto = objeto.querySelector('.precio').textContent;
    const cantidadObjeto = objeto.querySelector('.cantidadLista').value;
    const fotoObjeto = objeto.querySelector('.fotoProducto').getAttribute('src');
    let idObjeto = objeto.dataset.id;

    let producto = productosCarrito.find(p=> p.nombre === nombreObjeto);

    if(producto){
        producto.cantidad = Number(producto.cantidad) + Number(cantidadObjeto);
    } else {
        productosCarrito.push
        ({nombre: nombreObjeto, 
        precio: precioObjeto, 
        cantidad: cantidadObjeto, 
        foto: fotoObjeto,
        id: idObjeto,
        opcionEnvio : 1});
    }
    calcularCantidadCarrito();
    actualizarCarrito();
    console.log(productosCarrito);
};

document.addEventListener('click', (e)=>{
    if(e.target.classList.contains('añadirAlCarrito')){
        const objeto = e.target.parentElement;
        añadirAlCarrito(objeto);
    }
});

/*
Checar si esta vacio el carrito y ponerle su nombre
*/

export function carritoVacio(){
    if(productosCarrito.length === 0){
        contenedorCarrito.innerHTML = `EL CARRITO ESTA VACIO, DEBERIAS COMPRAR ALGO`;
    }
}


/*
Mostrar la lista dentro del contenedor del carrito
*/

export function actualizarCarrito(){
    contenedorCarrito.innerHTML = '';

    if(productosCarrito.length === 0){
        carritoVacio();
        localStorage.setItem('carritoGuardado', JSON.stringify(productosCarrito));
        return;
    }

    let botonIr = document.createElement('a');
    botonIr.textContent = 'Ir al carrito';
    botonIr.href = '../checkout.html';
    botonIr.classList.add('botonIr');

    contenedorCarrito.appendChild(botonIr);

    let precioTotal = document.createElement('p');
    precioTotal.textContent = valorTotalCarrito();
    contenedorCarrito.appendChild(precioTotal);

    productosCarrito.forEach((elemento)=>{
        let nombre = document.createElement('p');
        nombre.classList.add('nombreProducto')
        nombre.textContent = elemento.nombre;

        let precio = document.createElement('p');
        let valor = Number(elemento.precio) * Number(elemento.cantidad);
        precio.textContent = `Precio: ${valor}`

        let cantidad = document.createElement('p');
        cantidad.textContent = `Cantidad : ${Number(elemento.cantidad)}`;

        let divProducto = document.createElement('div')
        divProducto.classList.add('divisionProductoCarrito');
        divProducto.dataset.id = elemento.id;

        let borrar = document.createElement('button');
        borrar.classList.add('quitarDelCarrito');
        borrar.textContent = 'Qutiar del carrito'

        divProducto.append(nombre,precio,cantidad,borrar);
        contenedorCarrito.appendChild(divProducto);
    });

    localStorage.setItem('carritoGuardado', JSON.stringify(productosCarrito));
    calcularCantidadCarrito()
}

/* 
Eliminar un objeto del carrito
*/

contenedorCarrito.addEventListener('click', (e)=>{
    if(e.target.classList.contains('quitarDelCarrito')){
        borrarDelCarrito(e.target, productosCarrito);
        actualizarCarrito();
        calcularCantidadCarrito()
    }
})

export function borrarDelCarrito (idProductoBorrar,arreglo){
    let producto = idProductoBorrar.parentElement.dataset.id;

    let objetivo = arreglo.find(p=> p.id === producto);
    let objetivoIndex = arreglo.findIndex(p => p.id === producto);

    if(objetivo.cantidad > 1){
        objetivo.cantidad --;
    }else if(objetivo.cantidad === 1){
        arreglo.splice(objetivoIndex,1);
    }
}




/*
Abrir y cerrar el carrito
*/
botonCarrito.addEventListener('click', ()=>{
    contenedorCarrito.classList.toggle('oculto');
});

/*
calcular cantidad en el carrito
*/

function calcularCantidadCarrito(){
    let numero = 0;
    productosCarrito.forEach(element => {
        numero += Number(element.cantidad);
    });
    cantidadCarrito.textContent = numero;
}


function valorTotalCarrito(){
    let valorTotal = 0;
    productosCarrito.forEach(elemento =>{
        valorTotal += elemento.precio * elemento.cantidad;
    });
    return `el valor total es ${valorTotal}`;
}