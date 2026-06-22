export function llamarSaludo(fun){
    const xhr = new XMLHttpRequest();

    xhr.addEventListener('load',()=>{
        console.log(xhr.response);
        fun();
    });

    xhr.open('GET', 'https://supersimplebackend.dev');
    xhr.send();
}

export function  llamarCarrito (fun){
    const xhr = new XMLHttpRequest();

    xhr.addEventListener('load',()=>{
        console.log(xhr.response);
        fun();
    });

    xhr.open('GET', 'https://supersimplebackend.dev/cart')
    xhr.send();
}