import { mostrarProductos } from "./Chekout/checkout-productos.js";
import { calcularVenta } from "./Chekout/checkout-precios.js";
import { llamarSaludo, llamarCarrito } from "../data/backend.js";


let productosCarrito = JSON.parse(localStorage.getItem('carritoGuardado')) ||[];

 
Promise.all([
    new Promise ((resolve)=>{
        llamarSaludo(()=>{
            resolve();
        })
    }),
    new Promise((resolve)=>{
        llamarCarrito(()=>{
            resolve();
        })
    }).then(()=>{
        mostrarProductos(productosCarrito);
        calcularVenta();
    })
]);
 
/* 
new Promise ((resolve)=>{
    llamarSaludo(()=>{
        resolve();
    })

}).then(()=>{
    return new Promise((resolve)=>{
        llamarCarrito(()=>{
            resolve();
        })
    })
    
}).then(()=>{
    mostrarProductos(productosCarrito);
    calcularVenta();
});
*/

/*
llamarSaludo(mostrarProductos(productosCarrito));
calcularVenta();
*/