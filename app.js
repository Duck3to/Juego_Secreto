/*let titulo = document.querySelector("h1");
titulo.innerHTML = "Juego del número secreto"; //con el .innerHTML podemos cambiar el texto del h1

let parrafo = document.querySelector(".texto__parrafo"); //creo la variable parrafo y le asigno el valor del parrafo
parrafo.innerHTML ="Indica un número del 1 al 10";


*/ //pasamos de todo eso a todo lo de abajo
 
let numeroSecreto =0;
let intentos = 0;
let listaNumerosSorteados = []; // se declara la lista de números ya sorteados
let numeroMaximo = 10;
//Prácticamente esta función reduce el códifo en pocas líneas y se puede usar las veces que se requieran
function asignarTextoElemento(elemento , texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1; //con return retornamos el valor del número random
    //Guardamos el numero generado en una variable para poder verificarlo después y evitar que se repita
    //si el numero generado ya está en la lista de números sorteados, se genera otro número
    console.log(listaNumerosSorteados);
    console.log(numeroGenerado);
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento("p", "¡Llegaste al límite de números sorteables!");

    }else{
        if(listaNumerosSorteados.includes(numeroGenerado)){  //includes recorre la lista y verifica si el numero generado ya está en la lista
            return generarNumeroSecreto(); //si el numero generado ya está en la lista, se genera otro número
        }else{
        listaNumerosSorteados.push(numeroGenerado); //push agrega el numero generado a la lista de números sorteados
        return numeroGenerado; //si el numero generado no está en la lista, se retorna el numero generado
         }
    }
    
     
}

function verificarIntento(){ //así se crea una función para poder usarlo en el boton en html
    
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value); //con value, pedimos el valor del elemento con ese id, y con parseInt Obligamos a que sea de tipo Entero, por lo cual estaríamos evitando el comprar numeros con string
   
   if (numeroDeUsuario === numeroSecreto){
    asignarTextoElemento("p", `¡Has ganado! lo realizaste en ${intentos} ${(intentos === 1) ? "intento" : "intentos"}`); //en intentos se usa el operador ternarior que es practicamente un if resumido y dentro de una misma línea de código
    document.getElementById("reiniciar").removeAttribute("disabled");//con esta función se elimina el bloqueo del botón de nuevo juego
    
}   else{
    //El usuario no acertó
    if(numeroDeUsuario > numeroSecreto){
        asignarTextoElemento("p", "¡El número secreto es menor!");
    }else{
        asignarTextoElemento("p", "¡El número secreto es mayor!");
    }
    limpiarCaja(); //tiene que ir dentro del else indicando que se limpia cuando no acierta
   }
   intentos++;
   
   return;
}

function limpiarCaja(){
    document.getElementById("valorUsuario").value = ""; //con esta función seleccionamos el id y dejamos el valor de caja vacía
}
function condicionesIniciales(){
    asignarTextoElemento('h1', 'Desafío del número secreto');
    asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja();
    condicionesIniciales();
    //desactivar el botón de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled", true); //con esta función se desactiva el botón de nuevo juego, ya que la desactivacion con disabled queda en true

}
//Así es como se utiliza, primero el elemento luego va el texto, siempre va separado por una coma

condicionesIniciales();
