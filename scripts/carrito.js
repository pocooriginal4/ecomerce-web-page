carritoVacio();

/* 
Añadir al carrito
*/

document.addEventListener('click', (e)=>{
    if(e.target.classList.contains('añadirAlCarrito')){
        const objeto = e.target.parentElement;
        
        const nombreObjeto = objeto.querySelector('.nombre').textContent;
        const precioObjeto = objeto.querySelector('.precio').textContent;
        const cantidadObjeto = objeto.querySelector('.cantidadLista').value;

        let producto = productosCarrito.find(p=> p.nombre === nombreObjeto);

        if(producto){
            producto.cantidad = Number(producto.cantidad) + Number(cantidadObjeto);
        } else {
            productosCarrito.push
            ({nombre: nombreObjeto, precio: precioObjeto, cantidad: cantidadObjeto});
        }
        calcularCantidadCarrito();
        actualizarCarrito();
    }
});

/*
Checar si esta vacio el carrito y ponerle su nombre
*/

function carritoVacio(){
    if(productosCarrito.length === 0){
        contenedorCarrito.innerHTML = `EL CARRITO ESTA VACIO, DEBERIAS COMPRAR ALGO`;
    }
}

/*
Mostrar la lista dentro del contenedor del carrito
*/

function actualizarCarrito(){
    contenedorCarrito.innerHTML = '';

    let botonIr = document.createElement('button');
    botonIr.textContent = 'Ir al carrito';
    console.log('simon');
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
        console.log(`el precio es ${elemento.precio}`);
        console.log(`la cantidad es ${elemento.cantidad}`);
        let valor = Number(elemento.precio) * Number(elemento.cantidad);
        precio.textContent = `Precio: ${valor}`
        console.log(precio.textContent);

        let cantidad = document.createElement('p');
        cantidad.textContent = `Cantidad : ${Number(elemento.cantidad)}`;

        let divProducto = document.createElement('div')
        divProducto.classList.add('divisionProductoCarrito');

        let borrar = document.createElement('button');
        borrar.classList.add('quitarDelCarrito');
        borrar.textContent = 'Qutiar del carrito'

        divProducto.append(nombre,precio,cantidad,borrar);
        contenedorCarrito.appendChild(divProducto);
    });
    
    calcularCantidadCarrito()
}

/* 
Eliminar un objeto del carrito
*/

contenedorCarrito.addEventListener('click', (e)=>{
    if(e.target.classList.contains('quitarDelCarrito')){
        
        let producto = e.target.parentElement.querySelector('.nombreProducto').textContent;
        let objetivo = productosCarrito.find(p=> p.nombre === producto);
        let objetivoIndex = productosCarrito.findIndex(p => p.nombre === producto);
        console.log(objetivoIndex);
        
        
        if(objetivo.cantidad > 1){
            objetivo.cantidad --;
        }else if(objetivo.cantidad === 1){
            productosCarrito.splice(objetivoIndex,1);
        }
        actualizarCarrito();
    }
    carritoVacio()
    calcularCantidadCarrito()
})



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