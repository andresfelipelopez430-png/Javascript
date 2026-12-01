/*ARRAY O ARREGLOS
Un array es una estructura de datos que permite almacenas una colección de elementos; estos elementos
pueden ser cadenas de texto, valores numericos, booleanos, entre otros. Igualmente podrian ser un conjunto de 
funciones e inclusive otros arrays.
*/

// Declaración de un array vacio
let numeros = [];
// Llenar un array con elementos, cada elemento dentro del array se separa por comas.

numeros = [5,4,8,12,16,35,44,2];
document.writeln(' Elementos: ', numeros);
document.writeln(' <br>');
// Un array puede crearse directamente sin ser declarado:
Numeros = [5, 10, 15, 20, 25, 30, 25];
document.writeln(' Elementos: ' , Numeros);
document.writeln(' <br>');

// Visualizar uno o alguno de los elementos del array segun parametro o indice indicado
document.writeln( ' Elemento discriminado: ', numeros [3]);
document.writeln(' <br>');

document.writeln( ' Elemento discriminado: ', Numeros [0]);
// Cambiar un elemento del array indicado el indice de posicion y/o ubicacion existente y el valor del  elemento
//a cambiar
numeros[3] = 84;
document.writeln(' cambio de un elemento. ', numeros);
document.writeln(' <br>>-------------------------');
document.writeln(' <br>');

//Array con valores de tipo de texto o string 
let frutas = ['manzana', 'Peras', 'Mandarinas', 'Naranjas', 'Kiwi'];
document.writeln('Diversaa frutas: ', frutas);
document.writeln(' <br>');

//Metods de los array

//Ver la cantidad de elementos
document.writeln('Cantidad de elementos del array de frutas: ', frutas.length);
document.writeln(' <br>');
document.writeln('Cantidad de elementos del array de numeros: ', Numeros.length);
document.writeln(' <br>');

let abecedario= ['A', 'X', 'Z','C', 'B', 'R', 'S', 'W', 'K', 'T'];
document.writeln(abecedario);
document.writeln(abecedario.sort()); // Organiza alfabeticamente las letras.
document.writeln(' <br>');

document.writeln(abecedario.sort()); // Organiza alfabeticamente las letras.
document.writeln(' <br>');
