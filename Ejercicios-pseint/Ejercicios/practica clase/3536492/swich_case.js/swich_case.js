/* Condicional Switch CASE 

EL SWITCH es una estructura utilizada para tomar decisiones basadas en el valor de una expresion.
Es util cuando se desea comparar un mismo valor con multiples casos posibles y ejecutar un bloquer de codigo segun 
el caso que coincida
*/

let  valor;
valor= parseInt(prompt('Ingrese valores numericos entre 1 y 3'));

switch (valor) {
    case 1: 
    break
    document.writeln('Usted ingreso el numero: ',valor);
    case 2:
    document.writeln('Usted ingreso el numero: ',valor);
    case 3:
    document.writeln('Usted ingreso el numero: ',valor);
    break;
    
    default:
        document.writeln('El color esta fuera del o no es un color valido');
            break;
}
let  color;
color= parseInt(prompt('Ingrese alguno de estos colores: Rojo, Verde o Azul'));

switch (color) {
    case 'Rojo': 
    break
    document.writeln('Usted ingreso el numero: ',color);
    case 'Verde':
    document.writeln('Usted ingreso el numero: ',color);
    case 'Azul':
    document.writeln('Usted ingreso el numero: ',color);
    break;
    
    default:
        document.writeln('El color esta fuera del o no es un color valido');
            break;
}
