precio = 30000
cantidad = 0
total = 0



precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio;
cantidadSpan = document.querySelector(".cantidad");
cantidadSpan.innerHTML = cantidad;
totalSpan = document.querySelector(".valor-total");
totalSpan.innerHTML = total;
BotSum = document.getElementById("BotSum")
BotRest = document.getElementById("BotRest")

function sumar(){
    cantidad = cantidad + 1;
    total = cantidad * precio;
    cantidadSpan.innerHTML = cantidad;
    totalSpan.innerHTML = total;
}
function restar(){
    if (cantidad >0){
        cantidad = cantidad - 1;
        total = cantidad * precio;
        cantidadSpan.innerHTML = cantidad;
        totalSpan.innerHTML = total;
    }
}

BotSum.addEventListener("click", sumar);
BotRest.addEventListener("click", restar);