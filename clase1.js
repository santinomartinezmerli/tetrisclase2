// 1


function contar() {

    let i =1;

    while (i <=5) {

        console.log(i)

        i++;

    }

}


// 2




let nombres = ["Santi", "Mario", "Fran", "Emi"];

for(let i = 0; i < nombres.length; i++)
{
    console.log(nombres[i]);
}

//3



function determinarMes(num){
    switch (num) {
        case 1:
            console.log("Enero"); 
            break;
        case 2:
            console.log("Febrero");
            break;
        case 3:
            console.log("Marzo");
            break;
        case 4:
            console.log("Abril");
            break;
        case 5:
            console.log("Mayo");
            break;
        case 6:
            console.log("Junio");
            break;
        case 7:
            console.log("Julio");
            break;
        case 8:
            console.log("Agosto");
            break;
        case 9:
            console.log("Septiembre");
            break;
        case 10:
            console.log("Octubre");
            break;
        case 11:
            console.log("Noviembre");
            break;
        default:
            console.log("Diciembre");
            break;
    }
}

// 4

function mostrarPares(num1, num2){
    for (let i = num1; i <= num2; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}
