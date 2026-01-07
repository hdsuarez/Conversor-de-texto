// pedir al ususario nuestra palabra y el editor lo transforma en minuscula o mayuscula dependiendo del caso
//1. pedir al usuario la palabra con esto usamos el prompt

let palabra = prompt("Cual es la palabra: ");

//2. convertir todo a mayusculo o mninuscula 

let textoMayuscula = palabra.toUpperCase();

let textoMinuscula = palabra.toLowerCase();

//3. mostrar el mensaje en el prompt

alert("palabra original: " + palabra + " palabra en mayuscula: " + textoMayuscula + " palabra en minuscula: " + textoMinuscula)