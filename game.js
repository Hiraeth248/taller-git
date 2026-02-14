// Elegir numero aleatorio
let x = Math.floor(Math.random()*10) + 1;

//Juego de mayor o menor
for (let i = 1; i < 11; i++)
{
    number = prompt("Ingresa un número del 1 al 10: ");
    if(number < x)
    {
        console.log("El número debe ser mayor que " + number);
    }
    else if (number > x)
    {
        console.log("El número debe ser menor que " + number);
    }
    else
    {
        console.log("¡FELICIDADES! El número era " + number);
    }
}