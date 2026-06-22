class Producto{
    nombre;
    precio;
    foto;
    id;

    constructor(detalles){
        this.nombre = detalles.nombre;
        this.precio = detalles.precio;
        this.foto = detalles.foto;
        this.id = detalles.id;
    }
}

class Deportes extends Producto{
    talla;

    constructor(detalles){
        super(detalles);
        this.talla = detalles.talla;
    }
}

/* 
Productos que se muestran en la pagina
*/

export const contenidoProductos = 
[
    {nombre: 'balon', precio: 5000, foto: 'fotos/balon.jpg', id : 1010, tipo: 'deportes', talla: 1.5},
    {nombre: 'zapato', precio: 10000, foto: 'fotos/zapato.jpg', id : 1011, tipo: 'deportes', talla: 30},
    {nombre: 'comida para gato', precio: 2000, foto: 'fotos/comidaGato.jpg', id: 1012, tipo:'mascotas'},
    {nombre: 'martillo', precio: 15000, foto: 'fotos/martillo.png', id:1013, tipo: 'herramienta'},
    {nombre: 'armadura', precio: 5000, foto: 'fotos/armadura.jpg', id:1014, tipo:'herramienta'},
    {nombre: 'espada', precio: 8000, foto: 'fotos/espada.jpg', id:1015, tipo:'herramienta'},
    {nombre: 'computador', precio: 15000, foto: 'fotos/compu.jpg', id:1016, tipo : 'electronico'}
].map((productoDetalles) =>{
    if(productoDetalles.tipo === 'deportes'){
        return new Deportes(productoDetalles);
    }
    return new Producto(productoDetalles);
})

console.log(contenidoProductos);