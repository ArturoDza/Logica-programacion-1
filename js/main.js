let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));


if (num1 === num2 && num2 === num3) {
    console.log("Los tres números son iguales.");
} else {

    let mayor, interMedio, menor;


    if (num1 >= num2 && num1 >= num3) {
        mayor = num1;

        if (num2 >= num3) {
            interMedio = num2;
            menor = num3;
        } else {
            interMedio = num3;
            menor = num2;
        }

    } else if (num2 >= num1 && num2 >= num3) {
        mayor = num2;

        if (num1 >= num3) {
            interMedio = num1;
            menor = num3;
        } else {
            interMedio = num3;
            menor = num1;
        }

    } else {
        mayor = num3;

        if (num1 >= num2) {
            interMedio = num1;
            menor = num2;
        } else {
            interMedio = num2;
            menor = num1;
        }
    }

    console.log("Menor a mayor:", menor, interMedio, mayor);
    console.log("Mayor a menor:", mayor, interMedio, menor);
}//if else comparacion de numeros