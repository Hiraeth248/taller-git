// Elegir numero aleatorio
// const num = Math.random(1,10);

// Pedir un primer numero
// console.log("Ingresa un número: ");
// const attempt = console;

console.log("Adivina el número del 1 al 10")

const numeroRandom = Math.floor(Math.random()*10);
console.log(numeroRandom);
While()
{
    let nusuario = prompt("Adivina el número del 1 al 10")
    let rango = numeroRandom/nusuario;
}

if (rango == numeroRandom){
    console.log("Adivinaste")
    Break();
}
else if(rango >=0.25 && rango <= 1.25){
    console.log("Caliente")
    Continue();
}
else{
    console.log("frio")
    Continue();
}