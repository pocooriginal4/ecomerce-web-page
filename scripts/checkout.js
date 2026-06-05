
const contenedor = document.querySelector('.contenedorProductos');
productosCarrito = JSON.parse(localStorage.getItem('carritoGuardado')) || [];
const botonBorrarCache = document.querySelector('.borrarCache');
const botonRegresar = document.querySelector('.regresar');

console.log(productosCarrito);

function mostrarProductos(arreglo){
    contenedor.innerHTML = '';

    productosCarrito.forEach(producto => {
        let divProducto = document.createElement('div');
        divProducto.classList.add('contenedorIndividual');

        let formulario = document.createElement('form');
        formulario.id = 'listaProductos';

        let label = document.createElement('label');
        let inputRedondo = document.createElement('input');
        inputRedondo.type = 'checkbox';
        inputRedondo.name = 'opcion';
        inputRedondo.value = `${producto.nombre}`;
        label.append(inputRedondo);


        // el formulario de las bolitas estas

        let formularioEnvio = crearLosChecks(producto.id);

        // boton de borrar

        let botonBorrar = document.createElement('button');
        botonBorrar.classList.add('quitarDelCarrito');
        botonBorrar.textContent = 'Quitar del carrito';
        

        let imagen = document.createElement('img');
        imagen.src = producto.foto;
        imagen.classList.add('fotoProducto');

        let divInformacion = document.createElement('div');
        divInformacion.classList.add('contenedorInformacion');

        let nombre = document.createElement('p');
        nombre.textContent = producto.nombre.toUpperCase();
        nombre.classList.add('nombre');

        let precio = document.createElement('p');
        precio.textContent = producto.precio;
        precio.classList.add('precio');

        let cantidad = document.createElement('input');
        cantidad.type = 'number';
        cantidad.value = producto.cantidad;
        cantidad.classList.add('cantidad');
        
        divInformacion.append(nombre, precio, cantidad, botonBorrar);
        divProducto.append(label, imagen, divInformacion,formularioEnvio);
        contenedor.appendChild(divProducto);
    });
}
mostrarProductos(productosCarrito);


function crearLosChecks(id){
    let divBolitas = document.createElement('div');

    let opciones =[
        'Envio Inmediato, fecha de llegada mañana',
        'Envio de prioridad, fecha de llegada en una semana',
        'Envio normal, fecha de llegada en dos semanas'
    ]

    opciones.forEach(texto =>{
        let label = document.createElement('label');

        let radio = document.createElement('input');

        radio.type = 'radio';
        radio.name = id;
        radio.value = texto;

        label.append(radio,texto);
        divBolitas.append(label);
    })
   return divBolitas;
}