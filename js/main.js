const nombre = prompt("¿Cuál es tu nombre?");
const nacimiento = parseInt(prompt("¿En qué año naciste?"));
const anioActual = 2026;
const ciudad = prompt("¿En qué ciudad vivís?");

const edad = anioActual - nacimiento;

const mensaje = "Hola " + nombre + ", tenés " + edad +
    " años y vivís en " + ciudad + ".";

console.log(mensaje);
alert(mensaje);