export function borrarProducto(idProducto, productosCarrito, mostrarProductos, añadirBotones){
    let  objetivo = productosCarrito.find(p => String(p.id) === String(idProducto));
    let objetivoIndex = productosCarrito.findIndex(p => String(p.id) === String((idProducto)));

    if(objetivo.cantidad > 1){
        objetivo.cantidad --;
    } else if (objetivo.cantidad === 1){
        productosCarrito.splice(objetivoIndex,1);
    }
    localStorage.setItem('carritoGuardado',JSON.stringify(productosCarrito));
    mostrarProductos(productosCarrito);
}

export const opcionesDeEnvio =[
{
    id: 1,
    diasEnvio : 7,
    precio: 0
},
{
    id : 2,
    diasEnvio : 3,
    precio: 5000
},
{
    id : 3,
    diasEnvio: 1,
    precio: 10000
}
]