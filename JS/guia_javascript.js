// ================================================================
//          GUÍA COMPLETA DE JAVASCRIPT - CON EJEMPLOS
// ================================================================
// Puedes ejecutar este archivo con Node.js:  node guia_javascript.js
// O copiar secciones en la consola del navegador (F12)
// ================================================================


// ================================================================
// 1. VARIABLES
// ================================================================

var nombre = "Pedro";       // Antigua forma - evitar usar
let edad = 25;              // Moderna - puede reasignarse
const PI = 3.1416;          // Constante - no puede cambiar

let ciudad = "Bogotá";
ciudad = "Medellín";        // ✅ OK con let

// const pais = "Colombia";
// pais = "Argentina";      // ❌ Error: no se puede reasignar

console.log("=== VARIABLES ===");
console.log(nombre, edad, PI, ciudad);


// ================================================================
// 2. TIPOS DE DATOS
// ================================================================

let texto     = "Hola mundo";         // String
let numero    = 42;                   // Number
let decimal   = 3.14;                 // Number (decimal)
let esActivo  = true;                 // Boolean
let vacio     = null;                 // Null
let sinDef    = undefined;            // Undefined
let lista     = [1, 2, 3];           // Array
let objeto    = { nombre: "Ana" };   // Object

console.log("\n=== TIPOS DE DATOS ===");
console.log(typeof texto);    // "string"
console.log(typeof numero);   // "number"
console.log(typeof esActivo); // "boolean"
console.log(typeof lista);    // "object"
console.log(typeof objeto);   // "object"
console.log(typeof sinDef);   // "undefined"
console.log(typeof vacio);    // "object" (peculiaridad de JS)


// ================================================================
// 3. OPERADORES
// ================================================================

console.log("\n=== OPERADORES ARITMÉTICOS ===");
console.log(5 + 3);   // 8   suma
console.log(5 - 3);   // 2   resta
console.log(5 * 3);   // 15  multiplicación
console.log(5 / 2);   // 2.5 división
console.log(5 % 2);   // 1   módulo (residuo)
console.log(2 ** 3);  // 8   potencia

console.log("\n=== OPERADORES DE COMPARACIÓN ===");
console.log(5 == "5");   // true  - igual (no compara tipo)
console.log(5 === "5");  // false - estricto (compara tipo)
console.log(5 != 3);     // true
console.log(5 !== "5");  // true  - estricto
console.log(5 > 3);      // true
console.log(5 <= 5);     // true

console.log("\n=== OPERADORES LÓGICOS ===");
console.log(true && false);  // false - AND
console.log(true || false);  // true  - OR
console.log(!true);          // false - NOT


// ================================================================
// 4. STRINGS - CADENAS DE TEXTO
// ================================================================

console.log("\n=== STRINGS ===");

let frase = "  JavaScript es increíble  ";

console.log(frase.length);                        // longitud
console.log(frase.trim());                        // quita espacios
console.log(frase.toUpperCase());                 // MAYÚSCULAS
console.log(frase.toLowerCase());                 // minúsculas
console.log(frase.includes("increíble"));         // true
console.log(frase.replace("increíble", "genial")); // reemplaza
console.log(frase.trim().split(" "));             // divide en array
console.log(frase.trim().slice(0, 10));           // "JavaScript"
console.log(frase.trim().indexOf("es"));          // posición

// Template Literals (la mejor forma de concatenar)
let user = "María";
let userEdad = 28;
console.log(`Me llamo ${user} y tengo ${userEdad} años.`);
console.log(`El doble de mi edad es ${userEdad * 2}`);


// ================================================================
// 5. NÚMEROS Y MATH
// ================================================================

console.log("\n=== NUMBERS Y MATH ===");

console.log(Math.round(4.7));    // 5   - redondea
console.log(Math.floor(4.9));    // 4   - hacia abajo
console.log(Math.ceil(4.1));     // 5   - hacia arriba
console.log(Math.max(3, 7, 2));  // 7   - máximo
console.log(Math.min(3, 7, 2));  // 2   - mínimo
console.log(Math.abs(-15));      // 15  - valor absoluto
console.log(Math.sqrt(25));      // 5   - raíz cuadrada
console.log(Math.pow(2, 8));     // 256 - potencia
console.log(Math.random());      // número aleatorio 0-1

// Número aleatorio entre 1 y 100
let aleatorio = Math.floor(Math.random() * 100) + 1;
console.log("Aleatorio 1-100:", aleatorio);

// Conversión de tipos numéricos
console.log(Number("42"));        // 42
console.log(parseInt("10.5px"));  // 10
console.log(parseFloat("3.14m")); // 3.14
console.log(isNaN("hola"));       // true
console.log(isFinite(1/0));       // false


// ================================================================
// 6. CONDICIONALES
// ================================================================

console.log("\n=== CONDICIONALES ===");

// if / else if / else
let nota = 75;

if (nota >= 90) {
  console.log("Excelente");
} else if (nota >= 70) {
  console.log("Aprobado");         // <-- este se ejecuta
} else {
  console.log("Reprobado");
}

// Operador Ternario
let edadUser = 20;
let acceso = edadUser >= 18 ? "Mayor de edad" : "Menor de edad";
console.log(acceso); // "Mayor de edad"

// Switch
let dia = "lunes";
switch (dia) {
  case "lunes":
    console.log("Inicio de semana");
    break;
  case "viernes":
    console.log("Casi fin de semana");
    break;
  case "sábado":
  case "domingo":
    console.log("Fin de semana");
    break;
  default:
    console.log("Día regular");
}

// Nullish coalescing (??) - valor por defecto si es null/undefined
let configuracion = null;
let tema = configuracion ?? "oscuro";
console.log("Tema:", tema); // "oscuro"

// Optional chaining (?.) - evita errores con propiedades inexistentes
let perfil = { direccion: null };
console.log(perfil?.direccion?.ciudad); // undefined (sin error)


// ================================================================
// 7. BUCLES (LOOPS)
// ================================================================

console.log("\n=== BUCLES ===");

// for clásico
console.log("-- for clásico --");
for (let i = 0; i < 4; i++) {
  console.log(`Iteración ${i}`);
}

// while
console.log("-- while --");
let contador = 3;
while (contador > 0) {
  console.log(`Cuenta: ${contador}`);
  contador--;
}

// do...while (ejecuta al menos una vez)
console.log("-- do...while --");
let x = 0;
do {
  console.log("Se ejecuta al menos una vez, x =", x);
  x++;
} while (x < 1);

// for...of (para arrays)
console.log("-- for...of --");
let frutas = ["mango", "pera", "uva"];
for (let fruta of frutas) {
  console.log(fruta);
}

// for...in (para objetos)
console.log("-- for...in --");
let persona = { nombre: "Luis", edad: 30, ciudad: "Cali" };
for (let clave in persona) {
  console.log(`${clave}: ${persona[clave]}`);
}

// break y continue
console.log("-- break y continue --");
for (let i = 0; i < 8; i++) {
  if (i === 3) continue; // salta el 3
  if (i === 6) break;    // para en el 6
  console.log(i);        // imprime: 0,1,2,4,5
}


// ================================================================
// 8. FUNCIONES
// ================================================================

console.log("\n=== FUNCIONES ===");

// Función declarada (hoisting - se puede usar antes de declararla)
function saludar(nombre) {
  return `Hola, ${nombre}!`;
}
console.log(saludar("Carlos")); // "Hola, Carlos!"

// Función expresada
const multiplicar = function(a, b) {
  return a * b;
};
console.log(multiplicar(4, 5)); // 20

// Arrow Function (la forma más moderna y concisa)
const sumar = (a, b) => a + b;
console.log(sumar(3, 7)); // 10

// Arrow con cuerpo (cuando hay más de una línea)
const calcularDescuento = (precio, porciento) => {
  let descuento = precio * (porciento / 100);
  return precio - descuento;
};
console.log(calcularDescuento(100, 20)); // 80

// Parámetros por defecto
function presentar(nombre = "Invitado", rol = "usuario") {
  return `Bienvenido ${nombre}, eres ${rol}`;
}
console.log(presentar());                   // usa defaults
console.log(presentar("Sofía", "admin"));   // usa los dados

// Rest parameters (...args) - múltiples argumentos como array
function sumarTodo(...numeros) {
  return numeros.reduce((total, n) => total + n, 0);
}
console.log(sumarTodo(1, 2, 3, 4, 5)); // 15

// Funciones como argumentos (callbacks)
function ejecutar(fn, valor) {
  return fn(valor);
}
console.log(ejecutar(n => n * 2, 21)); // 42

// Funciones que retornan funciones (closures)
function crearMultiplicador(factor) {
  return (numero) => numero * factor;
}
const triplicar = crearMultiplicador(3);
console.log(triplicar(7)); // 21


// ================================================================
// 9. ARRAYS (ARREGLOS)
// ================================================================

console.log("\n=== ARRAYS ===");

let colores = ["rojo", "verde", "azul"];

// Métodos básicos
colores.push("amarillo");        // agrega al final
colores.unshift("blanco");       // agrega al inicio
let ultimo = colores.pop();      // elimina y devuelve el último
let primero = colores.shift();   // elimina y devuelve el primero

console.log(colores);                      // ["rojo", "verde", "azul"]
console.log(colores.length);               // 3
console.log(colores.indexOf("verde"));     // 1
console.log(colores.includes("azul"));     // true
console.log(colores.join(" - "));          // "rojo - verde - azul"
console.log(colores.reverse());            // ["azul", "verde", "rojo"]
console.log(colores.slice(0, 2));          // ["azul", "verde"] (no modifica)

// splice (modifica el array)
let numeros = [1, 2, 3, 4, 5];
numeros.splice(2, 1, 99);     // en pos 2, elimina 1, inserta 99
console.log(numeros);          // [1, 2, 99, 4, 5]

// concat y spread para unir arrays
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let unido1 = arr1.concat(arr2);    // método concat
let unido2 = [...arr1, ...arr2];   // spread operator
console.log(unido1);               // [1, 2, 3, 4, 5, 6]
console.log(unido2);               // [1, 2, 3, 4, 5, 6]

// ---- Métodos funcionales (los más poderosos) ----

let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// map() - transforma cada elemento, devuelve nuevo array
let dobles = nums.map(n => n * 2);
console.log("map:", dobles);      // [2,4,6,8,10,12,14,16,18,20]

// filter() - filtra elementos según condición
let pares = nums.filter(n => n % 2 === 0);
console.log("filter:", pares);    // [2,4,6,8,10]

// reduce() - acumula en un solo valor
let suma = nums.reduce((acum, n) => acum + n, 0);
console.log("reduce:", suma);     // 55

// find() - primer elemento que cumple la condición
let mayorA5 = nums.find(n => n > 5);
console.log("find:", mayorA5);    // 6

// findIndex() - índice del primer elemento que cumple
let idx = nums.findIndex(n => n > 5);
console.log("findIndex:", idx);   // 5

// every() - todos cumplen la condición?
let todosMayores = nums.every(n => n > 0);
console.log("every:", todosMayores); // true

// some() - al menos uno cumple la condición?
let algunoMayor9 = nums.some(n => n > 9);
console.log("some:", algunoMayor9);  // true

// flat() - aplana arrays anidados
let anidado = [1, [2, 3], [4, [5, 6]]];
console.log("flat:", anidado.flat());    // [1,2,3,4,[5,6]]
console.log("flat2:", anidado.flat(2));  // [1,2,3,4,5,6]

// sort() - ordena (OJO: modifica el original)
let desordenado = [3, 1, 4, 1, 5, 9, 2];
desordenado.sort((a, b) => a - b);     // ascendente
console.log("sort asc:", desordenado);  // [1,1,2,3,4,5,9]
desordenado.sort((a, b) => b - a);     // descendente
console.log("sort desc:", desordenado); // [9,5,4,3,2,1,1]

// Encadenamiento de métodos
let resultado = [1,2,3,4,5,6,7,8,9,10]
  .filter(n => n % 2 === 0)   // [2,4,6,8,10]
  .map(n => n ** 2)            // [4,16,36,64,100]
  .reduce((a, b) => a + b, 0); // 220
console.log("Encadenado:", resultado);


// ================================================================
// 10. OBJETOS
// ================================================================

console.log("\n=== OBJETOS ===");

// Creación de objeto
let auto = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2022,
  color: "rojo",
  // Método dentro del objeto
  arrancar() {
    return `El ${this.marca} ${this.modelo} arrancó.`;
  },
  describir: function() {
    return `${this.marca} - ${this.modelo} (${this.año})`;
  }
};

// Acceso a propiedades
console.log(auto.marca);          // "Toyota"
console.log(auto["modelo"]);      // "Corolla" (con corchetes)
console.log(auto.arrancar());     // método
console.log(auto.describir());

// Agregar y eliminar propiedades
auto.velocidad = 180;             // nueva propiedad
delete auto.color;                // eliminar propiedad
console.log(auto);

// Verificar si una propiedad existe
console.log("marca" in auto);          // true
console.log("color" in auto);          // false
console.log(auto.hasOwnProperty("año")); // true

// Obtener claves, valores y entradas
console.log(Object.keys(auto));    // ["marca","modelo","año","arrancar","describir","velocidad"]
console.log(Object.values(auto));  // los valores
console.log(Object.entries(auto)); // [["marca","Toyota"], ...]

// Destructuring de objetos
const { marca, modelo, año } = auto;
console.log(marca, modelo, año);  // Toyota Corolla 2022

// Destructuring con alias
const { marca: fabricante, modelo: version } = auto;
console.log(fabricante, version); // Toyota Corolla

// Destructuring con valor por defecto
const { turbo = false } = auto;
console.log(turbo); // false (no existía en el objeto)

// Spread operator en objetos
let autoBase = { marca: "Honda", año: 2023 };
let autoCompleto = { ...autoBase, modelo: "Civic", color: "azul" };
console.log(autoCompleto); // { marca:"Honda", año:2023, modelo:"Civic", color:"azul" }

// Object.assign (fusionar objetos)
let obj1 = { a: 1, b: 2 };
let obj2 = { b: 3, c: 4 };
let fusionado = Object.assign({}, obj1, obj2);
console.log(fusionado); // { a:1, b:3, c:4 } (b se sobreescribe)

// Propiedad shorthand (cuando la variable tiene el mismo nombre)
let titulo = "JS";
let version2 = "ES2024";
let doc = { titulo, version2 }; // equivale a { titulo: titulo, version: version }
console.log(doc);

// Propiedades calculadas (computed properties)
let clave = "nombre";
let registro = { [clave]: "Juan", [`${clave}Completo`]: "Juan Pérez" };
console.log(registro); // { nombre:"Juan", nombreCompleto:"Juan Pérez" }


// ================================================================
// 11. DESESTRUCTURACIÓN Y SPREAD
// ================================================================

console.log("\n=== DESESTRUCTURACIÓN Y SPREAD ===");

// Desestructuración de arrays
let [primero2, segundo, ...resto] = [10, 20, 30, 40, 50];
console.log(primero2); // 10
console.log(segundo);  // 20
console.log(resto);    // [30, 40, 50]

// Intercambiar variables sin aux
let a = 1, b2 = 2;
[a, b2] = [b2, a];
console.log(a, b2); // 2 1

// Spread para copiar array sin referencia
let original = [1, 2, 3];
let copia = [...original];
copia.push(4);
console.log(original); // [1,2,3] - no se modificó
console.log(copia);    // [1,2,3,4]

// Spread para pasar args
let puntos = [3, 7, 1, 9, 2];
console.log(Math.max(...puntos)); // 9


// ================================================================
// 12. CLASES (Programación Orientada a Objetos)
// ================================================================

console.log("\n=== CLASES ===");

class Animal {
  // Constructor: se ejecuta al crear un objeto
  constructor(nombre, sonido) {
    this.nombre = nombre;
    this.sonido = sonido;
    this.vivo = true;
  }

  // Método
  hablar() {
    return `${this.nombre} dice: ${this.sonido}!`;
  }

  // Getter
  get info() {
    return `Animal: ${this.nombre}`;
  }

  // Método estático (se llama en la clase, no en instancias)
  static reino() {
    return "Animalia";
  }
}

// Herencia
class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre, "Guau");  // llama al constructor padre
    this.raza = raza;
  }

  // Sobreescribir método
  hablar() {
    return `${this.nombre} (${this.raza}) ladra: Guau guau!`;
  }

  // Método propio
  buscarPalo() {
    return `${this.nombre} fue a buscar el palo!`;
  }
}

let gato = new Animal("Michi", "Miau");
console.log(gato.hablar());         // "Michi dice: Miau!"
console.log(gato.info);             // getter
console.log(Animal.reino());        // método estático

let perro = new Perro("Rex", "Labrador");
console.log(perro.hablar());        // método sobreescrito
console.log(perro.buscarPalo());
console.log(perro instanceof Perro);   // true
console.log(perro instanceof Animal);  // true (hereda)


// ================================================================
// 13. MANEJO DE ERRORES
// ================================================================

console.log("\n=== MANEJO DE ERRORES ===");

// try / catch / finally
try {
  let resultado = 10;
  if (resultado > 5) throw new Error("El número es muy grande");
  console.log(resultado);
} catch (error) {
  console.log("Error capturado:", error.message);
} finally {
  console.log("Esto siempre se ejecuta (finally)");
}

// Tipos de errores
try {
  null.propiedad; // TypeError
} catch (e) {
  console.log(`${e.name}: ${e.message}`);
}

try {
  eval("código @#$ inválido"); // SyntaxError
} catch (e) {
  console.log(`${e.name}: ${e.message}`);
}

// Error personalizado
class ErrorDeValidacion extends Error {
  constructor(mensaje, campo) {
    super(mensaje);
    this.name = "ErrorDeValidacion";
    this.campo = campo;
  }
}

try {
  throw new ErrorDeValidacion("El email es inválido", "email");
} catch (e) {
  console.log(`${e.name} en campo '${e.campo}': ${e.message}`);
}


// ================================================================
// 14. PROMESAS Y ASINCRONÍA
// ================================================================

console.log("\n=== PROMESAS Y ASYNC/AWAIT ===");

// Promesa básica
const promesa = new Promise((resolve, reject) => {
  let exito = true;
  if (exito) {
    resolve("Operación exitosa!");
  } else {
    reject("Algo salió mal");
  }
});

promesa
  .then(resultado => console.log("Promesa:", resultado))
  .catch(error => console.log("Error:", error))
  .finally(() => console.log("Promesa finalizada"));

// Simulación de función asíncrona
function esperarSegundos(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// async / await - la forma más legible
async function obtenerDatos() {
  try {
    console.log("Iniciando petición...");
    await esperarSegundos(100); // simula espera de red
    console.log("Datos obtenidos!");
    return { id: 1, nombre: "Usuario" };
  } catch (error) {
    console.log("Error en petición:", error);
  }
}

obtenerDatos().then(datos => console.log("Resultado:", datos));

// Promise.all - ejecuta múltiples promesas en paralelo
async function paralelo() {
  let [p1, p2, p3] = await Promise.all([
    Promise.resolve("A"),
    Promise.resolve("B"),
    Promise.resolve("C")
  ]);
  console.log("Promise.all:", p1, p2, p3);
}
paralelo();

// Promise.race - la primera que resuelva gana
async function carrera() {
  let ganador = await Promise.race([
    new Promise(r => setTimeout(() => r("Lento"), 200)),
    new Promise(r => setTimeout(() => r("Rápido"), 50))
  ]);
  console.log("Promise.race ganador:", ganador); // "Rápido"
}
carrera();


// ================================================================
// 15. MÓDULOS (para Node.js o con type="module" en browser)
// ================================================================

// En Node.js (CommonJS):
// const fs = require('fs');
// module.exports = { miFuncion };

// En ES Modules (moderno):
// export const PI = 3.1416;
// export function saludar(nombre) { return `Hola ${nombre}`; }
// export default class MiClase { ... }

// Importar:
// import { PI, saludar } from './miModulo.js';
// import MiClase from './miModulo.js';

console.log("\n=== MÓDULOS ===");
console.log("Los módulos permiten dividir el código en archivos.");
console.log("Usa 'export' para exponer y 'import' para usar.");


// ================================================================
// 16. MÉTODOS ÚTILES DEL OBJETO GLOBAL
// ================================================================

console.log("\n=== MÉTODOS GLOBALES ÚTILES ===");

// JSON
let objetoJS = { nombre: "Ana", edad: 25, hobbies: ["leer", "correr"] };
let jsonString = JSON.stringify(objetoJS);        // objeto → string JSON
let deVuelta  = JSON.parse(jsonString);           // string → objeto
console.log("JSON.stringify:", jsonString);
console.log("JSON.parse:", deVuelta);
console.log("Hobby:", deVuelta.hobbies[0]);

// JSON con formato (indentado)
console.log(JSON.stringify(objetoJS, null, 2));

// Conversión de tipos
console.log(String(42));        // "42"
console.log(Number("3.14"));    // 3.14
console.log(Boolean(0));        // false
console.log(Boolean("texto"));  // true
console.log(Boolean(""));       // false
console.log(Boolean(null));     // false

// Date
let ahora = new Date();
console.log("Fecha actual:", ahora.toLocaleDateString("es-CO"));
console.log("Hora actual:", ahora.toLocaleTimeString("es-CO"));
console.log("Año:", ahora.getFullYear());
console.log("Mes (0-11):", ahora.getMonth());
console.log("Día:", ahora.getDate());


// ================================================================
// 17. CLOSURES Y PATRONES AVANZADOS
// ================================================================

console.log("\n=== CLOSURES ===");

// Un closure "recuerda" el contexto donde fue creado
function crearContador() {
  let count = 0;         // variable privada
  return {
    incrementar() { count++; },
    decrementar() { count--; },
    valor()       { return count; }
  };
}

let contador1 = crearContador();
let contador2 = crearContador();   // independiente del primero

contador1.incrementar();
contador1.incrementar();
contador1.incrementar();
contador2.incrementar();

console.log("Contador 1:", contador1.valor()); // 3
console.log("Contador 2:", contador2.valor()); // 1

// Memoización (caché de resultados)
function memoizar(fn) {
  let cache = {};
  return function(n) {
    if (n in cache) {
      console.log(`Cache hit para ${n}`);
      return cache[n];
    }
    cache[n] = fn(n);
    return cache[n];
  };
}

const fibonacciMemo = memoizar(function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n-1) + fibonacci(n-2);
});

console.log(fibonacciMemo(10)); // 55
console.log(fibonacciMemo(10)); // 55 (desde caché)


// ================================================================
// 18. ITERADORES Y GENERADORES
// ================================================================

console.log("\n=== GENERADORES ===");

// Un generador produce valores uno por uno con yield
function* generadorPares(hasta) {
  for (let i = 0; i <= hasta; i += 2) {
    yield i;
  }
}

let pares2 = generadorPares(10);
console.log(pares2.next().value); // 0
console.log(pares2.next().value); // 2
console.log(pares2.next().value); // 4

// Usar en for...of
for (let par of generadorPares(8)) {
  process.stdout.write(par + " "); // 0 2 4 6 8
}
console.log();

// Generador infinito
function* ids() {
  let id = 1;
  while (true) {
    yield id++;
  }
}

let generadorID = ids();
console.log("ID:", generadorID.next().value); // 1
console.log("ID:", generadorID.next().value); // 2
console.log("ID:", generadorID.next().value); // 3


// ================================================================
// 19. PATRONES DE DISEÑO COMUNES EN JS
// ================================================================

console.log("\n=== PATRONES DE DISEÑO ===");

// Singleton - una sola instancia
const Configuracion = (() => {
  let instancia;
  function crear() {
    return { tema: "oscuro", idioma: "es", version: "1.0" };
  }
  return {
    obtener() {
      if (!instancia) instancia = crear();
      return instancia;
    }
  };
})();

let config1 = Configuracion.obtener();
let config2 = Configuracion.obtener();
console.log(config1 === config2); // true - misma instancia

// Observer (pub/sub)
class EventEmitter {
  constructor() {
    this.eventos = {};
  }
  on(evento, callback) {
    if (!this.eventos[evento]) this.eventos[evento] = [];
    this.eventos[evento].push(callback);
  }
  emit(evento, datos) {
    (this.eventos[evento] || []).forEach(cb => cb(datos));
  }
  off(evento, callback) {
    this.eventos[evento] = (this.eventos[evento] || [])
      .filter(cb => cb !== callback);
  }
}

let bus = new EventEmitter();
bus.on("login", user => console.log("Usuario logueado:", user));
bus.on("login", user => console.log("Registrando acceso de:", user));
bus.emit("login", "María");  // dispara ambos listeners


// ================================================================
// 20. BUENAS PRÁCTICAS
// ================================================================

console.log("\n=== BUENAS PRÁCTICAS ===");

// ✅ Usa const por defecto, let cuando necesites reasignar
const MAX_INTENTOS = 3;  // const para valores que no cambian

// ✅ Usa === en lugar de ==
// ✅ Nombres descriptivos en camelCase para variables/funciones
// ✅ Nombres en PascalCase para clases
// ✅ Nombres en UPPER_SNAKE_CASE para constantes

// ✅ Arrow functions para callbacks cortos
let cuadrados = [1,2,3].map(n => n * n);

// ✅ Destructuring para código más limpio
function mostrarUsuario({ nombre, email, rol = "usuario" }) {
  console.log(`${nombre} (${email}) - Rol: ${rol}`);
}
mostrarUsuario({ nombre: "Ana", email: "ana@mail.com" });

// ✅ Spread para no mutar arrays/objetos originales
const agregarItem = (arr, item) => [...arr, item];
let lista1 = [1,2,3];
let lista2 = agregarItem(lista1, 4);
console.log(lista1); // [1,2,3] - sin mutar

// ✅ Optional chaining para acceso seguro
let config = {};
let puerto = config?.servidor?.puerto ?? 3000;
console.log("Puerto:", puerto); // 3000 (valor por defecto)

// ✅ Async/await con try-catch para manejo claro de errores

// ❌ EVITAR:
// - var (usar let/const)
// - == (usar ===)
// - Nombres de variable sin contexto: x, data, temp
// - Modificar arrays/objetos directamente sin necesidad

console.log("\n✅ ¡Guía completa de JavaScript terminada!");
console.log("Ejecuta con: node guia_javascript.js");
