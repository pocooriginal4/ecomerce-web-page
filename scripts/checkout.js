import { mostrarProductos } from "./Chekout/checkout-productos.js";
import { calcularVenta } from "./Chekout/checkout-precios.js";

let productosCarrito = JSON.parse(localStorage.getItem('carritoGuardado')) ||[];

mostrarProductos(productosCarrito);
calcularVenta();