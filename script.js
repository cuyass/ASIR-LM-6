let saludo = "Hola, Profe!";
let numero = 420;
let coches = ["Seat", "Fiat", "Audi", "Ferrari"];
let estudiante = {nombre: "Helena", edad: 30, carrera: "Medicina"};
let numeros = [10, 20, 30, 40, 50];
let edad = 11;

console.log(saludo, numero, coches, estudiante);
alert(saludo);

console.log(numeros[3]);

function mayorDeEdad(edad) {
  if (edad >= 18) {
      return("Es mayor de edad.");
  } else {
      return("Es menor de edad.");
  }
}
console.log(mayorDeEdad(edad));

function multiplicar(a, b, c) {
    return a * b * c;
}
console.log(multiplicar(2, 5, 8));

document.getElementById("resultado1").innerText += " " + numeros[3];
document.getElementById("resultado2").innerText += " " + mayorDeEdad(edad);
document.getElementById("resultado3").innerText += " " + multiplicar(2, 5, 8);