/*
Clase 18 - Ejercicios: primeros pasos
Vídeo: https://youtu.be/1glVfFxj8a4?t=4733
*/

// 1. Escribe un comentario en una línea
// Hola este es un comentario simple

// 2. Escribe un comentario en varias líneas
/*
holaaa como esta jr
*/

// 3. Declara variables con valores asociados a todos los datos de tipo primitivos
let saludo = "hola"; // string
let numero = 42; // number
let booleano = true; // boolean
// 4. Imprime por consola el valor de todas las variables
console.log(saludo);
console.log(numero);
console.log(booleano);

// 5. Imprime por consola el tipo de todas las variables
console.log(typeof saludo);
console.log(typeof numero);
console.log(typeof booleano);

// 6. A continuación, modifica los valores de las variables por otros del mismo tipo
saludo = "buenos dias";
numero = 100;
booleano = false;

// 7. A continuación, modifica los valores de las variables por otros de distinto tipo
saludo = 25;
numero = "cincuenta";
booleano = "verdadero";

// 8. Declara constantes con valores asociados a todos los tipos de datos primitivos
const saludoConst = "hola"; // string
const numeroConst = 42; // number
const booleanoConst = true; // boolean

// 9. A continuación, modifica los valores de las constantes
// saludoConst = "buenos dias"; // Error
// numeroConst = 100; // Error
// booleanoConst = false; // Error

// 10. Comenta las líneas que produzcan algún tipo de error al ejecutarse
// Las líneas que intentan modificar las constantes están comentadas para evitar errores
// saludoConst = "buenos dias"; // Error
// numeroConst = 100; // Error
// booleanoConst = false; // Error