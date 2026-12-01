class Vehiculos {
    marca = 'Toyota';
    modelo = 'Corolla';
    color = 'Azul';
    año = '2026';
    combustible = 'Diesel';
    tipo = 'Sedán';
    precio = '$78.285.000';

    acelerar() {
        return `El ${this.marca} acelera de 0 a 100 km/h en tan solo 3 segundos.`;
    }

    frenar() {
        return `El ${this.marca} ${this.modelo} puede frenar de 100 a 0 km/h en tan solo 2.5 segundos.`;
    }
}

const ferrari = new Vehiculos();

document.writeln(`Marca: ${ferrari.marca}<br>`);
document.writeln(`Modelo: ${ferrari.modelo}<br>`);
document.writeln(`Color: ${ferrari.color}<br>`);
document.writeln(`Año: ${ferrari.año}<br>`);
document.writeln(`Combustible: ${ferrari.combustible}<br>`);
document.writeln(`Tipo: ${ferrari.tipo}<br>`);
document.writeln(`Precio: ${ferrari.precio}<br>`);
document.writeln(`${ferrari.acelerar()}<br>`);
document.writeln(`${ferrari.frenar()}<br><br>`);

class Animales {
    nombre = 'Perro';
    especie = 'Mamífero';
    habitat = 'Vida doméstica';
    velocidad = '30 km/h';
    sonido = 'Ladrido grave';

    correr() {
        return `El ${this.nombre} (${this.especie}) puede alcanzar una velocidad de ${this.velocidad}.`;
    }

    emitirSonido() {
        return `El ${this.nombre} emite un ${this.sonido}.`;
    }
}

const perro = new Animales();

document.writeln(`Nombre: ${perro.nombre}<br>`);
document.writeln(`Especie: ${perro.especie}<br>`);
document.writeln(`Hábitat: ${perro.habitat}<br>`);
document.writeln(`Velocidad: ${perro.velocidad}<br>`);
document.writeln(`Sonido: ${perro.sonido}<br>`);
document.writeln(`${perro.correr()}<br>`);
document.writeln(`${perro.emitirSonido()}<br>`);

/*Herencia SUbclases y Metodos */

class Deportistas {
    constructor(nombre, apellido) {
        this.nombre = nombre;
        this.apellido = apellido;
    }
}

class Futbolista extends Deportistas {
    constructor(nombre, apellido, goles) {
        super(nombre, apellido);
        this._goles = goles;
    }

    get goles() {
        return this._goles;
    }

    set goles(newGoals) {
        this._goles = newGoals;
    }
}

let futbolista2 = new Futbolista('Lionel', 'Messi', 5);
document.writeln("Nombre: ", futbolista2.nombre, "<br>");
document.writeln(Apellido)
