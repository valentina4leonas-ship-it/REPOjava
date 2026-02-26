//EJERCICIO#1
let nombre = "Valentina";
let edad = 18;
let ciudad = "Popayán";

console.log("Hola, mi nombre es " + nombre + ", tengo " + edad + " años y vivo en " + ciudad + ".");

//EJERCICIO#2
function sumar(a, b, c, d, e) {
  return a + b + c + d + e;
}

console.log(sumar(1, 2, 3, 4, 5));

//EJERCICIO#3
function saludo(nombre, edad) {
  return "Hola " + nombre + ", tienes " + edad + " años.";
}

console.log(saludo("Valentina", 18));

//EJERCICIO#4
// Crear el objeto persona
let persona = {
    nombre: "Valentina",
    edad: 18,
    profesion: "Estudiante"
};

// Imprimir cada propiedad usando punto (.)
console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.profesion);

//EJERCICIO#5
let persona2 = {
    nombre: "paula",
    edad: 20,
    profesion: "Estudiante"
};

// Agregar nueva propiedad
persona.ciudad = "Popayán";

console.log(persona);

//EJERCICIO#6
function mostrarPersona(objeto) {
    console.log("Nombre:", objeto.nombre);
    console.log("Profesión:", objeto.profesion);
}

mostrarPersona(persona);

//EJERCICIO#7
let estudiante = {
    nombre: "Valentina",
    notas: {
        matematicas: 4.5,
        ingles: 4.8
    }
};

console.log(estudiante.notas.matematicas);

//EJERCICIO#8
let carro = {
    marca: "Toyota",
    modelo: "2017",
    propietario: {
        nombre: "Carlos",
        edad: 35
    }
};

console.log(carro.propietario.nombre);

//EJERCICIO#9
function mostrarCarro(carro) {
    console.log("Marca:", carro.marca);
    console.log("Propietario:", carro.propietario.nombre);
}

mostrarCarro(carro);

//EJERCICIO#10
persona.edad = 19;
console.log(persona.edad);

//EJERCICIO#11
let { nombre2, profesion } = persona;

console.log(nombre);
console.log(profesion);

//EJERCICIO#12
let { marca, modelo } = carro;
console.log(marca);
console.log(modelo);

//EJERCICIO#13
let { propietario } = carro;
let { nombre: nombrePropietario, edad: edadPropietario } = propietario;

console.log(nombrePropietario);
console.log(edadPropietario);

//EJERCICIO#14
function mostrarDatos({ nombre, edad }) {
    console.log(nombre, edad);
}

mostrarDatos(persona);

//EJERCICIO#15
function mostrarMarca({ marca }) {
    console.log(marca);
}

mostrarMarca(carro);

//EJERCICIO#16
let { nombre: nuevoNombre } = persona;
console.log(nuevoNombre);

//EJERCICIO#17
let copiaPersona = { ...persona };
copiaPersona.nombre = "Laura";

console.log(persona.nombre); // Valentina
console.log(copiaPersona.nombre); // Laura

//EJERCICIO#18
let copiaCarro = { ...carro };
copiaCarro.propietario.nombre = "carlos ";

console.log(carro.propietario.nombre); // También cambia

//EJERCICIO#19
let libro = {
    titulo: "JavaScript Básico",
    autor: {
        nombre: "Ana",
        edad: 40
    },
    editorial: "TechBooks"
};

function mostrarLibro({ titulo, autor: { nombre } }) {
    console.log(`El libro ${titulo} fue escrito por ${nombre}`);
}

mostrarLibro(libro); 