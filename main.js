// "cosas que pasan en tu web con o sin interacción del usuario" //

// EVENTOS JS
// eventos de raton (click, doble click, mouseover, etc)
// eventos de teclado (pulsar enter para aceptar, mover objeto, etc)
// document.addEventListener para que funcione directo evento teclado
// eventos de carga de pagina (onload, window.open(), scroll)
// eventos de enviar datos (submit, preventDefault, etc)

// A RECORDAR: donde en HTML se usa el 'on' (onclick), en JS no se usa el 'on' (click)
// se recomienda usar en JS miobjeto.addEventListener('click', llamarFuncion)

// TIMING FUNCTIONS JS
// setInterval() llama a una función cada x segundos
// setTimeout() llama a una función tras un tiempo (delay)

const bola = document.querySelector(".bola"); //querySelector lee clases, ids o etiquetas
const botonParar = document.getElementById("parar");
const miInput = document.getElementById("descansar");

// evento click raton:
bola.addEventListener("click", anim1); //cuando haga click sobre la bola, llamará a la función anim1
botonParar.addEventListener("click", parar);

function anim1() {
  bola.style.animationPlayState = "running";
}

function parar() {
  bola.style.animationPlayState = "paused";
  bola.removeEventListener("click", anim1); //elimina el evento click en bola = mover para siempre
}

// evento teclado enter
// keydown o keyup
//document.addEventListener("keydown", parar); //cualquier tecla para la animacion

// si quieres llamar a esa funcion solamente si aprietas Enter por ejemplo, hay que verificar el .key del evento
document.addEventListener("keydown", function (evento) {
  if (evento.key == "Enter") {
    console.log(evento);
    console.log(evento.key);
    console.log(evento.type);
    parar();
  }
});

miInput.addEventListener("keyup", function (evento) {
  if (evento.key == "Enter") {
    alert("A DESAYUNAR!!!");
  }
});

// mover por teclado la bola:

let x = 0, y = 0;
const paso = 10; //cantidad de pixeles que se mueve

// funcion flecha (evento) => {codigo}
document.addEventListener("keydown", (e) => {

  if (e.key === "ArrowRight") x += paso;
  if (e.key === "ArrowLeft") x -= paso;
  if (e.key === "ArrowDown") y += paso;
  if (e.key === "ArrowUp") y -= paso;

  //usar left aqui interfiere con la animacion keyframes que tambien usa left
  // en este caso para que no hay conflicto, habria que usar transform()
  bola.style.left = x + "px"; //si no pones px no funciona
  bola.style.top = y + "px";
});

// para tema de colisiones, se usa getBoundindClinetRect. info aqui:
// https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect

// timing functions
// setTimeout tarda unos segundos en llamar a una función

setTimeout(anuncio, 3000); //llama a la funcion anuncio al cabo de 3 segundos

function anuncio(){
    alert("ANUNCIO AÑOS 90'\nte lo juro por Snoopy");
}

//setInterval : llama a una funcion cada x tiempo
const cajaContador = document.getElementById("cuenta");
let contador = 0;

//para poder parar el evento, guardarlo en variable
let intervalo = setInterval(cuenta,  1000);

function cuenta(){
    cajaContador.innerHTML = contador; //muestra el numero
    contador++; //suma uno al contador
    if(contador > 10){
        //si es mayor de 10, para el intervalo
        clearInterval(intervalo);
    }
}