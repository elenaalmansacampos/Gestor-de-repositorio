
//let i = 1 → empezamos en 1
//i <= 100 → se ejecuta mientras i sea menor o igual a 100
//i++ → en cada vuelta, i aumenta en 1
//Resultado: el bucle recorre todos los números del 1 al 100
//condiciones:  i % 15 === 0
//% es el operador módulo → da el resto de una división
//Si el resto es 0, significa que el número es divisible

// i % 15 === 0 → divisible por 15
// Es lo mismo que decir: divisible por 3 y 5 a la vez
//i % 3 === 0
//Si el número es divisible por 3:imprime "Fizz"
//i % 5 === 0: Si el número es divisible por 5  imprime "Buzz"


//Resultado del ejercicio, stage 1:

//for (let i = 1; i <= 100; i++) {
  //if (i % 15 === 0) {
   // console.log("FizzBuzz");
 // } else if (i % 3 === 0) {
  //  console.log("Fizz");
 // } else if (i % 5 === 0) {
  //  console.log("Buzz");
  //} else {
 //   console.log(i);
 // }
//}

//explicación stage 2:
//Defino una función que recibe un número n
//Su objetivo: decidir qué devolver (número, "Fizz", "Buzz" o "FizzBuzz")
//Convierte el número a string (texto) (3 → "3" , 13 → "13")
//Esto se hace porque luego quieres comprobar si el número contiene un dígito
//isFizz: Es true si:el número es divisible por 3 (n % 3 === 0)  O contiene un "3" ("13", "23"...)
// isBuzz: Es true si: es divisible por 5 O contiene un "5"
//El bucle: for (let....) recorre del 1 al 100, para cada número: llama a la funcion e imprime resultado
//lógica → fizzBuzzValue(n) y  salida → console.log(...)

//Resultado del ejercicio, stage 1:
function fizzBuzzValue(n) {
  const str = n.toString();

  const isFizz = n % 3 === 0 || str.includes("3");
  const isBuzz = n % 5 === 0 || str.includes("5");

  if (isFizz && isBuzz) return "FizzBuzz";
  if (isFizz) return "Fizz";
  if (isBuzz) return "Buzz";

  return n;
}

// imprimir del 1 al 100
for (let i = 1; i <= 100; i++) {
  console.log(fizzBuzzValue(i));
}