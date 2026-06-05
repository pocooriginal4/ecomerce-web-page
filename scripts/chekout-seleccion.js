botonBorrarCache.addEventListener('click', ()=>{
    localStorage.removeItem('carritoGuardado');
    window.location.href = 'amazon.html';
});

botonRegresar.addEventListener('click', ()=>{
    window.location.href = 'amazon.html';
});