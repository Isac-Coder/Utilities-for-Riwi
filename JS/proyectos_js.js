#!/usr/bin/env node
"use strict";

const readline = require("readline");

// ─────────────────────────────────────────────
//  UTILIDADES COMPARTIDAS
// ─────────────────────────────────────────────
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const preguntar = (msg) => new Promise((res) => rl.question(msg, res));

const limpiar  = () => process.stdout.write("\x1Bc");
const esperar  = (ms) => new Promise((r) => setTimeout(r, ms));

// Colores ANSI
const C = {
  reset:  "\x1b[0m",
  bold:   "\x1b[1m",
  dim:    "\x1b[2m",
  red:    "\x1b[31m",
  green:  "\x1b[32m",
  yellow: "\x1b[33m",
  blue:   "\x1b[34m",
  magenta:"\x1b[35m",
  cyan:   "\x1b[36m",
  white:  "\x1b[37m",
  bgBlue: "\x1b[44m",
  bgGreen:"\x1b[42m",
  bgRed:  "\x1b[41m",
  bgCyan: "\x1b[46m",
};

const col  = (color, txt) => `${C[color]}${txt}${C.reset}`;
const bold = (txt)        => `${C.bold}${txt}${C.reset}`;
const linea= (car = "─", n = 50) => col("dim", car.repeat(n));

async function pausar() {
  await preguntar(col("dim", "\n  Presiona Enter para continuar..."));
}

function centrar(txt, ancho = 50) {
  const limpio = txt.replace(/\x1b\[[0-9;]*m/g, "");
  const pad = Math.max(0, Math.floor((ancho - limpio.length) / 2));
  return " ".repeat(pad) + txt;
}

// ═══════════════════════════════════════════════════════════════
//  PROYECTO 1 — GESTOR DE TAREAS (TO-DO APP)
// ═══════════════════════════════════════════════════════════════
const todo = (() => {
  let tareas = [];
  let nextId = 1;

  const PRIORIDADES = { alta: "🔴", media: "🟡", baja: "🟢" };

  function cabecera() {
    limpiar();
    console.log(linea("═"));
    console.log(centrar(col("cyan", bold("  ✅  GESTOR DE TAREAS  ✅  "))));
    console.log(linea("═"));
    const total     = tareas.length;
    const hechas    = tareas.filter(t => t.hecha).length;
    const pendientes = total - hechas;
    console.log(`  ${col("green","Completadas:")} ${hechas}   ${col("yellow","Pendientes:")} ${pendientes}   ${col("dim","Total:")} ${total}`);
    console.log(linea());
  }

  function listar() {
    cabecera();
    if (tareas.length === 0) {
      console.log(col("dim", "\n  No hay tareas. ¡Agrega una!\n"));
      return;
    }
    console.log();
    tareas.forEach(t => {
      const estado = t.hecha ? col("green", "✔") : col("yellow", "○");
      const texto  = t.hecha ? col("dim", t.titulo) : bold(t.titulo);
      const prioridad = PRIORIDADES[t.prioridad] ?? "⚪";
      const fecha  = col("dim", `  [${t.fechaCreacion}]`);
      const etiq   = t.etiquetas.length ? col("cyan", ` #${t.etiquetas.join(" #")}`) : "";
      console.log(`  ${col("dim","#"+String(t.id).padStart(2,"0"))} ${estado} ${prioridad} ${texto}${etiq}${fecha}`);
    });
    console.log();
  }

  async function agregar() {
    cabecera();
    console.log(bold("\n  Nueva tarea\n"));
    const titulo = (await preguntar("  Título: ")).trim();
    if (!titulo) return console.log(col("red", "  Título vacío."));

    const desc  = (await preguntar("  Descripción (opcional): ")).trim();

    console.log("  Prioridad: [A]lta  [M]edia  [B]aja");
    const p = (await preguntar("  → ")).toLowerCase();
    const prioridad = p === "a" ? "alta" : p === "b" ? "baja" : "media";

    const etiqStr = (await preguntar("  Etiquetas (separadas por coma): ")).trim();
    const etiquetas = etiqStr ? etiqStr.split(",").map(e => e.trim()).filter(Boolean) : [];

    const tarea = {
      id: nextId++,
      titulo,
      descripcion: desc,
      prioridad,
      etiquetas,
      hecha: false,
      fechaCreacion: new Date().toLocaleDateString("es-CO"),
      fechaFin: null,
    };
    tareas.push(tarea);
    console.log(col("green", `\n  ✅ Tarea "${titulo}" agregada con éxito.`));
  }

  async function completar() {
    listar();
    const id = parseInt(await preguntar("  ID a completar (0 para cancelar): "));
    if (!id) return;
    const t = tareas.find(t => t.id === id);
    if (!t) return console.log(col("red", "  Tarea no encontrada."));
    t.hecha = !t.hecha;
    t.fechaFin = t.hecha ? new Date().toLocaleDateString("es-CO") : null;
    console.log(col("green", `\n  ${t.hecha ? "✔ Completada" : "↩ Reabierta"}: "${t.titulo}"`));
  }

  async function eliminar() {
    listar();
    const id = parseInt(await preguntar("  ID a eliminar (0 para cancelar): "));
    if (!id) return;
    const idx = tareas.findIndex(t => t.id === id);
    if (idx === -1) return console.log(col("red", "  Tarea no encontrada."));
    const [eliminada] = tareas.splice(idx, 1);
    console.log(col("red", `\n  🗑  Eliminada: "${eliminada.titulo}"`));
  }

  async function filtrar() {
    cabecera();
    console.log("  Filtrar por: [P]endientes  [C]ompletadas  [E]tiqueta  [Pr]ioridad");
    const op = (await preguntar("  → ")).toLowerCase();
    let resultado = [];

    if (op === "p") {
      resultado = tareas.filter(t => !t.hecha);
    } else if (op === "c") {
      resultado = tareas.filter(t => t.hecha);
    } else if (op === "e") {
      const etiq = (await preguntar("  Etiqueta: ")).trim();
      resultado = tareas.filter(t => t.etiquetas.includes(etiq));
    } else if (op === "pr") {
      console.log("  [A]lta  [M]edia  [B]aja");
      const p = (await preguntar("  → ")).toLowerCase();
      const prioridad = p === "a" ? "alta" : p === "b" ? "baja" : "media";
      resultado = tareas.filter(t => t.prioridad === prioridad);
    }

    console.log(linea());
    if (resultado.length === 0) {
      console.log(col("dim", "  Sin resultados."));
    } else {
      resultado.forEach(t => {
        const estado = t.hecha ? col("green","✔") : col("yellow","○");
        console.log(`  ${estado} ${PRIORIDADES[t.prioridad]} ${bold(t.titulo)}`);
      });
    }
  }

  async function estadisticas() {
    cabecera();
    const total     = tareas.length;
    const hechas    = tareas.filter(t => t.hecha).length;
    const pct       = total ? Math.round((hechas/total)*100) : 0;
    const porPrioridad = { alta: 0, media: 0, baja: 0 };
    tareas.forEach(t => porPrioridad[t.prioridad]++);

    const barLen = 30;
    const llena  = Math.round((pct / 100) * barLen);
    const barra  = col("green","█".repeat(llena)) + col("dim","░".repeat(barLen - llena));

    console.log(`\n  Progreso: [${barra}] ${col("bold",pct+"%")}\n`);
    console.log(`  🔴 Alta:   ${porPrioridad.alta} tareas`);
    console.log(`  🟡 Media:  ${porPrioridad.media} tareas`);
    console.log(`  🟢 Baja:   ${porPrioridad.baja} tareas`);
    console.log(`\n  ${col("green","Completadas:")} ${hechas} / ${total}`);
  }

  return async function menu() {
    // Datos de muestra
    if (tareas.length === 0) {
      tareas.push({ id: nextId++, titulo: "Aprender JavaScript", descripcion: "", prioridad: "alta",   etiquetas: ["estudio"], hecha: true,  fechaCreacion: "01/05/2025", fechaFin: "10/05/2025" });
      tareas.push({ id: nextId++, titulo: "Hacer ejercicio",     descripcion: "", prioridad: "media",  etiquetas: ["salud"],   hecha: false, fechaCreacion: "02/05/2025", fechaFin: null });
      tareas.push({ id: nextId++, titulo: "Leer un libro",       descripcion: "", prioridad: "baja",   etiquetas: ["ocio"],    hecha: false, fechaCreacion: "03/05/2025", fechaFin: null });
    }

    let salir = false;
    while (!salir) {
      listar();
      console.log(`  ${bold("1.")} Agregar tarea`);
      console.log(`  ${bold("2.")} Completar / reabrir`);
      console.log(`  ${bold("3.")} Eliminar tarea`);
      console.log(`  ${bold("4.")} Filtrar tareas`);
      console.log(`  ${bold("5.")} Estadísticas`);
      console.log(`  ${bold("0.")} Volver al menú principal`);
      console.log(linea());
      const op = (await preguntar("  Opción: ")).trim();
      switch (op) {
        case "1": await agregar();       await pausar(); break;
        case "2": await completar();     await pausar(); break;
        case "3": await eliminar();      await pausar(); break;
        case "4": await filtrar();       await pausar(); break;
        case "5": await estadisticas();  await pausar(); break;
        case "0": salir = true; break;
        default:  console.log(col("red","  Opción inválida.")); await pausar();
      }
    }
  };
})();


// ═══════════════════════════════════════════════════════════════
//  PROYECTO 2 — CARRITO DE COMPRAS
// ═══════════════════════════════════════════════════════════════
const tienda = (() => {
  const catalogo = [
    { id: 1, nombre: "Laptop Pro",      precio: 2500000, stock: 5,  categoria: "Tecnología" },
    { id: 2, nombre: "Mouse Inalámbrico", precio: 85000, stock: 20, categoria: "Tecnología" },
    { id: 3, nombre: "Teclado Mecánico", precio: 320000, stock: 10, categoria: "Tecnología" },
    { id: 4, nombre: "Monitor 27\"",    precio: 980000,  stock: 7,  categoria: "Tecnología" },
    { id: 5, nombre: "Camiseta Polo",   precio: 55000,   stock: 30, categoria: "Ropa" },
    { id: 6, nombre: "Jeans Slim",      precio: 120000,  stock: 15, categoria: "Ropa" },
    { id: 7, nombre: "Zapatillas Run",  precio: 280000,  stock: 12, categoria: "Ropa" },
    { id: 8, nombre: "Café Premium",    precio: 35000,   stock: 50, categoria: "Alimentos" },
    { id: 9, nombre: "Chocolate Fino",  precio: 22000,   stock: 40, categoria: "Alimentos" },
  ];

  let carrito = [];
  const fmt = (n) => `$${n.toLocaleString("es-CO")}`;

  function cabecera() {
    limpiar();
    const items = carrito.reduce((s, i) => s + i.cantidad, 0);
    const total  = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
    console.log(linea("═"));
    console.log(centrar(col("yellow", bold("  🛒  CARRITO DE COMPRAS  🛒  "))));
    console.log(linea("═"));
    console.log(`  ${col("yellow","🛒 Carrito:")} ${items} items   ${col("green","💰 Total:")} ${bold(fmt(total))}`);
    console.log(linea());
  }

  function mostrarCatalogo(lista = catalogo) {
    console.log(`\n  ${"ID".padEnd(4)} ${"Producto".padEnd(22)} ${"Precio".padEnd(14)} ${"Stock".padEnd(6)} Categoría`);
    console.log(linea("-"));
    lista.forEach(p => {
      const stockCol = p.stock > 5 ? col("green", String(p.stock).padEnd(6)) : col("red", String(p.stock).padEnd(6));
      console.log(`  ${String(p.id).padEnd(4)} ${p.nombre.padEnd(22)} ${fmt(p.precio).padEnd(14)} ${stockCol} ${col("dim", p.categoria)}`);
    });
    console.log();
  }

  function mostrarCarrito() {
    if (carrito.length === 0) {
      console.log(col("dim", "\n  El carrito está vacío.\n"));
      return;
    }
    console.log(`\n  ${"Producto".padEnd(22)} ${"Precio".padEnd(14)} ${"Cant.".padEnd(7)} Subtotal`);
    console.log(linea("-"));
    carrito.forEach(item => {
      const sub = item.precio * item.cantidad;
      console.log(`  ${item.nombre.padEnd(22)} ${fmt(item.precio).padEnd(14)} ${String(item.cantidad).padEnd(7)} ${col("green", fmt(sub))}`);
    });
    console.log(linea("-"));
    const subtotal  = carrito.reduce((s,i) => s + i.precio * i.cantidad, 0);
    const descuento = subtotal >= 500000 ? subtotal * 0.1 : 0;
    const total     = subtotal - descuento;
    if (descuento > 0) {
      console.log(`  ${"Subtotal:".padEnd(43)} ${fmt(subtotal)}`);
      console.log(`  ${col("green","Descuento 10% (compra > $500k):").padEnd(43)} -${fmt(descuento)}`);
    }
    console.log(`  ${bold("TOTAL:").padEnd(43)} ${col("green", bold(fmt(total)))}`);
    console.log();
  }

  async function agregarAlCarrito() {
    cabecera();
    mostrarCatalogo();
    const id = parseInt(await preguntar("  ID del producto (0 para cancelar): "));
    if (!id) return;
    const prod = catalogo.find(p => p.id === id);
    if (!prod) return console.log(col("red","  Producto no encontrado."));
    if (prod.stock === 0) return console.log(col("red","  Sin stock."));

    const cant = parseInt(await preguntar(`  Cantidad (max ${prod.stock}): `)) || 1;
    if (cant < 1 || cant > prod.stock) return console.log(col("red","  Cantidad inválida."));

    const existente = carrito.find(i => i.id === id);
    if (existente) {
      existente.cantidad = Math.min(existente.cantidad + cant, prod.stock);
    } else {
      carrito.push({ ...prod, cantidad: cant });
    }
    prod.stock -= cant;
    console.log(col("green", `\n  ✅ ${prod.nombre} × ${cant} agregado al carrito.`));
  }

  async function quitarDelCarrito() {
    cabecera();
    mostrarCarrito();
    if (carrito.length === 0) return;
    const id = parseInt(await preguntar("  ID del producto a quitar (0 para cancelar): "));
    if (!id) return;
    const idx = carrito.findIndex(i => i.id === id);
    if (idx === -1) return console.log(col("red","  No está en el carrito."));
    const item = carrito.splice(idx, 1)[0];
    const prod = catalogo.find(p => p.id === id);
    if (prod) prod.stock += item.cantidad;
    console.log(col("yellow", `\n  🗑  "${item.nombre}" eliminado del carrito.`));
  }

  async function finalizarCompra() {
    cabecera();
    mostrarCarrito();
    if (carrito.length === 0) return;
    const conf = (await preguntar("  ¿Confirmar compra? (s/n): ")).toLowerCase();
    if (conf !== "s") return console.log(col("yellow","\n  Compra cancelada."));

    const metodo = (await preguntar("  Método de pago — [1] Efectivo  [2] Tarjeta  [3] Nequi: ")).trim();
    const metodos = { "1": "Efectivo", "2": "Tarjeta", "3": "Nequi" };

    const subtotal  = carrito.reduce((s,i) => s + i.precio * i.cantidad, 0);
    const descuento = subtotal >= 500000 ? subtotal * 0.1 : 0;
    const total     = subtotal - descuento;

    console.log(linea());
    console.log(centrar(col("green", bold("  🎉 ¡COMPRA EXITOSA!  🎉  "))));
    console.log(linea());
    console.log(`  Método:   ${bold(metodos[metodo] ?? "Efectivo")}`);
    console.log(`  Total pagado: ${col("green", bold(fmt(total)))}`);
    console.log(`  Pedido #${Math.floor(Math.random()*90000+10000)}`);
    console.log(linea());
    carrito = [];
  }

  async function buscarFiltrar() {
    cabecera();
    console.log("  Buscar por: [N]ombre  [C]ategoría  [P]recio máximo");
    const op = (await preguntar("  → ")).toLowerCase();
    let resultado = catalogo;

    if (op === "n") {
      const term = (await preguntar("  Nombre (parcial): ")).toLowerCase();
      resultado = catalogo.filter(p => p.nombre.toLowerCase().includes(term));
    } else if (op === "c") {
      const cats = [...new Set(catalogo.map(p => p.categoria))];
      console.log("  Categorías: " + cats.join(", "));
      const cat = (await preguntar("  Categoría: ")).trim();
      resultado = catalogo.filter(p => p.categoria.toLowerCase() === cat.toLowerCase());
    } else if (op === "p") {
      const max = parseInt(await preguntar("  Precio máximo ($): "));
      resultado = catalogo.filter(p => p.precio <= max);
    }

    mostrarCatalogo(resultado);
    if (resultado.length === 0) console.log(col("dim","  Sin resultados."));
  }

  return async function menu() {
    let salir = false;
    while (!salir) {
      cabecera();
      console.log(`  ${bold("1.")} Ver catálogo`);
      console.log(`  ${bold("2.")} Agregar al carrito`);
      console.log(`  ${bold("3.")} Ver carrito`);
      console.log(`  ${bold("4.")} Quitar del carrito`);
      console.log(`  ${bold("5.")} Buscar / filtrar`);
      console.log(`  ${bold("6.")} Finalizar compra`);
      console.log(`  ${bold("0.")} Volver al menú principal`);
      console.log(linea());
      const op = (await preguntar("  Opción: ")).trim();
      switch (op) {
        case "1": cabecera(); mostrarCatalogo(); await pausar(); break;
        case "2": await agregarAlCarrito();  await pausar(); break;
        case "3": cabecera(); mostrarCarrito(); await pausar(); break;
        case "4": await quitarDelCarrito();  await pausar(); break;
        case "5": await buscarFiltrar();     await pausar(); break;
        case "6": await finalizarCompra();   await pausar(); break;
        case "0": salir = true; break;
        default:  console.log(col("red","  Opción inválida.")); await pausar();
      }
    }
  };
})();


// ═══════════════════════════════════════════════════════════════
//  PROYECTO 3 — SISTEMA DE ESTUDIANTES Y NOTAS
// ═══════════════════════════════════════════════════════════════
const colegio = (() => {
  let estudiantes = [];
  let nextId = 1;

  const MATERIAS = ["Matemáticas","Español","Ciencias","Historia","Inglés","Arte"];

  const calcularPromedio = (notas) =>
    notas.length ? +(notas.reduce((s,n) => s + n, 0) / notas.length).toFixed(2) : 0;

  const obtenerEstado = (prom) =>
    prom >= 9   ? col("green",  "⭐ Excelente") :
    prom >= 7   ? col("cyan",   "✅ Aprobado")  :
    prom >= 5   ? col("yellow", "⚠️  Básico")   :
                  col("red",    "❌ Reprobado");

  function cabecera() {
    limpiar();
    console.log(linea("═"));
    console.log(centrar(col("magenta", bold("  🎓  SISTEMA ACADÉMICO  🎓  "))));
    console.log(linea("═"));
    console.log(`  ${col("magenta","Estudiantes:")} ${estudiantes.length}`);
    console.log(linea());
  }

  function listarEstudiantes() {
    cabecera();
    if (estudiantes.length === 0) {
      console.log(col("dim","\n  Sin estudiantes registrados.\n"));
      return;
    }
    console.log(`\n  ${"ID".padEnd(4)} ${"Nombre".padEnd(22)} ${"Grado".padEnd(8)} ${"Promedio".padEnd(10)} Estado`);
    console.log(linea("-"));
    estudiantes.forEach(e => {
      const prom = calcularPromedio(Object.values(e.notas).flat());
      console.log(`  ${String(e.id).padEnd(4)} ${e.nombre.padEnd(22)} ${e.grado.padEnd(8)} ${String(prom).padEnd(10)} ${obtenerEstado(prom)}`);
    });
    console.log();
  }

  async function agregarEstudiante() {
    cabecera();
    console.log(bold("\n  Nuevo estudiante\n"));
    const nombre = (await preguntar("  Nombre completo: ")).trim();
    if (!nombre) return console.log(col("red","  Nombre vacío."));
    const grado = (await preguntar("  Grado (ej: 10A): ")).trim() || "N/A";
    const edad  = parseInt(await preguntar("  Edad: ")) || 0;
    const notas = {};
    MATERIAS.forEach(m => notas[m] = []);
    estudiantes.push({ id: nextId++, nombre, grado, edad, notas, fechaIngreso: new Date().toLocaleDateString("es-CO") });
    console.log(col("green", `\n  ✅ "${nombre}" registrado correctamente.`));
  }

  async function agregarNota() {
    listarEstudiantes();
    if (estudiantes.length === 0) return;
    const id = parseInt(await preguntar("  ID del estudiante (0 para cancelar): "));
    if (!id) return;
    const est = estudiantes.find(e => e.id === id);
    if (!est) return console.log(col("red","  Estudiante no encontrado."));

    console.log(`\n  Materias disponibles:`);
    MATERIAS.forEach((m, i) => console.log(`  ${col("cyan", i+1+".")} ${m}`));
    const idx = parseInt(await preguntar("  Número de materia: ")) - 1;
    if (idx < 0 || idx >= MATERIAS.length) return console.log(col("red","  Materia inválida."));

    const materia = MATERIAS[idx];
    const nota = parseFloat(await preguntar(`  Nota para ${materia} (0-10): `));
    if (isNaN(nota) || nota < 0 || nota > 10) return console.log(col("red","  Nota inválida (debe ser 0-10)."));

    est.notas[materia].push(nota);
    console.log(col("green", `\n  ✅ Nota ${nota} registrada en ${materia} para ${est.nombre}.`));
  }

  async function verBoletin() {
    listarEstudiantes();
    if (estudiantes.length === 0) return;
    const id = parseInt(await preguntar("  ID del estudiante (0 para cancelar): "));
    if (!id) return;
    const est = estudiantes.find(e => e.id === id);
    if (!est) return console.log(col("red","  Estudiante no encontrado."));

    cabecera();
    console.log(`\n  ${bold("📋 BOLETÍN DE CALIFICACIONES")}`);
    console.log(linea("-"));
    console.log(`  Nombre:  ${bold(est.nombre)}`);
    console.log(`  Grado:   ${est.grado}   Edad: ${est.edad}   Ingreso: ${est.fechaIngreso}`);
    console.log(linea("-"));

    let promedios = [];
    MATERIAS.forEach(m => {
      const ns = est.notas[m];
      const prom = calcularPromedio(ns);
      if (ns.length > 0) promedios.push(prom);
      const notasStr = ns.length ? ns.join(", ") : col("dim","Sin notas");
      const promStr  = ns.length ? obtenerEstado(prom) + col("dim",` (${prom})`) : col("dim","---");
      console.log(`  ${m.padEnd(15)} Notas: ${notasStr.padEnd(20)} ${promStr}`);
    });

    console.log(linea("-"));
    const promGeneral = calcularPromedio(promedios);
    console.log(`  ${bold("Promedio general:")} ${bold(String(promGeneral))}  ${obtenerEstado(promGeneral)}`);
  }

  async function ranking() {
    cabecera();
    console.log(bold("\n  🏆 RANKING GENERAL\n"));
    const ranked = estudiantes
      .map(e => ({
        nombre: e.nombre,
        grado: e.grado,
        prom: calcularPromedio(Object.values(e.notas).flat())
      }))
      .sort((a, b) => b.prom - a.prom);

    const medallas = ["🥇","🥈","🥉"];
    ranked.forEach((e, i) => {
      const medal = medallas[i] ?? `  ${i+1}.`;
      console.log(`  ${medal}  ${e.nombre.padEnd(22)} [${e.grado}]  ${obtenerEstado(e.prom)} ${col("dim","("+e.prom+")")}`);
    });
    if (ranked.length === 0) console.log(col("dim","  Sin estudiantes."));
    console.log();
  }

  async function estadisticasCurso() {
    cabecera();
    if (estudiantes.length === 0) return console.log(col("dim","\n  Sin datos.\n"));
    console.log(bold("\n  📊 ESTADÍSTICAS DEL CURSO\n"));

    MATERIAS.forEach(m => {
      const todasNotas = estudiantes.flatMap(e => e.notas[m]);
      if (todasNotas.length === 0) return;
      const prom = calcularPromedio(todasNotas);
      const max  = Math.max(...todasNotas);
      const min  = Math.min(...todasNotas);
      console.log(`  ${m.padEnd(15)} Prom: ${String(prom).padEnd(6)} Max: ${String(max).padEnd(5)} Min: ${min}`);
    });

    const promedios = estudiantes.map(e => calcularPromedio(Object.values(e.notas).flat()));
    const aprobados  = promedios.filter(p => p >= 7).length;
    const reprobados = promedios.filter(p => p < 5).length;
    console.log(linea("-"));
    console.log(`  ${col("green","Aprobados (≥7):")}  ${aprobados}`);
    console.log(`  ${col("red","Reprobados (<5):")} ${reprobados}`);
    console.log(`  Promedio del curso: ${bold(String(calcularPromedio(promedios)))}`);
  }

  return async function menu() {
    // Datos de muestra
    if (estudiantes.length === 0) {
      const muestra = [
        { nombre: "Valentina García", grado: "10A", edad: 15 },
        { nombre: "Sebastián López",  grado: "10A", edad: 16 },
        { nombre: "Isabella Torres",  grado: "11B", edad: 17 },
      ];
      const notasMuestra = [
        [8.5,9.0,7.5,8.0,9.5,7.0],
        [6.0,7.5,5.5,6.5,7.0,8.0],
        [9.5,9.0,9.5,8.5,9.0,9.5],
      ];
      muestra.forEach((m, idx) => {
        const notas = {};
        MATERIAS.forEach((mat, i) => { notas[mat] = [notasMuestra[idx][i]]; });
        estudiantes.push({ id: nextId++, ...m, notas, fechaIngreso: "01/01/2025" });
      });
    }

    let salir = false;
    while (!salir) {
      listarEstudiantes();
      console.log(`  ${bold("1.")} Agregar estudiante`);
      console.log(`  ${bold("2.")} Registrar nota`);
      console.log(`  ${bold("3.")} Ver boletín`);
      console.log(`  ${bold("4.")} Ranking del curso`);
      console.log(`  ${bold("5.")} Estadísticas`);
      console.log(`  ${bold("0.")} Volver al menú principal`);
      console.log(linea());
      const op = (await preguntar("  Opción: ")).trim();
      switch (op) {
        case "1": await agregarEstudiante();   await pausar(); break;
        case "2": await agregarNota();         await pausar(); break;
        case "3": await verBoletin();          await pausar(); break;
        case "4": await ranking();             await pausar(); break;
        case "5": await estadisticasCurso();   await pausar(); break;
        case "0": salir = true; break;
        default:  console.log(col("red","  Opción inválida.")); await pausar();
      }
    }
  };
})();


// ═══════════════════════════════════════════════════════════════
//  PROYECTO 4 — MINI BANCO / BILLETERA DIGITAL
// ═══════════════════════════════════════════════════════════════
const banco = (() => {
  let cuentas = [];
  let nextId  = 1;
  const fmt   = (n) => `$${n.toLocaleString("es-CO")}`;

  const TIPOS = { ahorro: "💙 Ahorros", corriente: "🟢 Corriente", credito: "🔴 Crédito" };

  function cabecera() {
    limpiar();
    console.log(linea("═"));
    console.log(centrar(col("green", bold("  🏦  BANCO DIGITAL JS  🏦  "))));
    console.log(linea("═"));
  }

  function encontrarCuenta(num) {
    return cuentas.find(c => c.numero === num);
  }

  function registrarMovimiento(cuenta, tipo, monto, descripcion) {
    cuenta.movimientos.push({
      tipo,
      monto,
      descripcion,
      fecha: new Date().toLocaleString("es-CO"),
      saldo: cuenta.saldo,
    });
  }

  async function crearCuenta() {
    cabecera();
    console.log(bold("\n  Abrir cuenta nueva\n"));
    const titular = (await preguntar("  Nombre del titular: ")).trim();
    if (!titular) return console.log(col("red","  Nombre vacío."));

    console.log("  Tipo: [1] Ahorros  [2] Corriente  [3] Crédito");
    const t = (await preguntar("  → ")).trim();
    const tipo = t === "2" ? "corriente" : t === "3" ? "credito" : "ahorro";

    const deposito = parseInt(await preguntar("  Depósito inicial ($): ")) || 0;
    const numero   = String(nextId++).padStart(6, "0");
    const pin      = String(Math.floor(Math.random() * 9000) + 1000);

    cuentas.push({
      numero,
      titular,
      tipo,
      saldo: deposito,
      pin,
      movimientos: deposito > 0
        ? [{ tipo: "depósito", monto: deposito, descripcion: "Apertura de cuenta", fecha: new Date().toLocaleString("es-CO"), saldo: deposito }]
        : [],
      fechaCreacion: new Date().toLocaleDateString("es-CO"),
    });

    console.log(linea());
    console.log(col("green", bold("  ✅ Cuenta creada exitosamente\n")));
    console.log(`  Número: ${bold(numero)}`);
    console.log(`  Titular: ${titular}`);
    console.log(`  Tipo: ${TIPOS[tipo]}`);
    console.log(`  Saldo inicial: ${col("green", fmt(deposito))}`);
    console.log(col("yellow", `  PIN: ${pin}  (guárdalo, no se vuelve a mostrar)`));
  }

  async function autenticar() {
    const num = (await preguntar("  Número de cuenta: ")).trim();
    const cuenta = encontrarCuenta(num);
    if (!cuenta) { console.log(col("red","  Cuenta no encontrada.")); return null; }
    const pin = (await preguntar("  PIN: ")).trim();
    if (pin !== cuenta.pin) { console.log(col("red","  PIN incorrecto.")); return null; }
    return cuenta;
  }

  async function depositar() {
    cabecera();
    console.log(bold("\n  💰 Depósito\n"));
    const cuenta = await autenticar();
    if (!cuenta) return;

    const monto = parseInt(await preguntar("  Monto a depositar ($): "));
    if (!monto || monto <= 0) return console.log(col("red","  Monto inválido."));
    const desc = (await preguntar("  Descripción (opcional): ")).trim() || "Depósito";

    cuenta.saldo += monto;
    registrarMovimiento(cuenta, "depósito", monto, desc);
    console.log(col("green", `\n  ✅ Depósito de ${fmt(monto)} realizado.`));
    console.log(`  Saldo actual: ${col("green", bold(fmt(cuenta.saldo)))}`);
  }

  async function retirar() {
    cabecera();
    console.log(bold("\n  💸 Retiro\n"));
    const cuenta = await autenticar();
    if (!cuenta) return;

    console.log(`  Saldo disponible: ${col("green", fmt(cuenta.saldo))}`);
    const monto = parseInt(await preguntar("  Monto a retirar ($): "));
    if (!monto || monto <= 0) return console.log(col("red","  Monto inválido."));
    if (monto > cuenta.saldo) return console.log(col("red","  Saldo insuficiente."));

    const desc = (await preguntar("  Descripción (opcional): ")).trim() || "Retiro";
    cuenta.saldo -= monto;
    registrarMovimiento(cuenta, "retiro", monto, desc);
    console.log(col("green", `\n  ✅ Retiro de ${fmt(monto)} realizado.`));
    console.log(`  Saldo actual: ${col("green", bold(fmt(cuenta.saldo)))}`);
  }

  async function transferir() {
    cabecera();
    console.log(bold("\n  🔄 Transferencia\n"));
    console.log("  Cuenta origen:");
    const origen = await autenticar();
    if (!origen) return;

    const numDest = (await preguntar("  Número de cuenta destino: ")).trim();
    const destino = encontrarCuenta(numDest);
    if (!destino) return console.log(col("red","  Cuenta destino no encontrada."));
    if (destino.numero === origen.numero) return console.log(col("red","  No puedes transferirte a ti mismo."));

    console.log(`  Destino: ${bold(destino.titular)}`);
    console.log(`  Saldo disponible: ${col("green", fmt(origen.saldo))}`);
    const monto = parseInt(await preguntar("  Monto ($): "));
    if (!monto || monto <= 0) return console.log(col("red","  Monto inválido."));
    if (monto > origen.saldo) return console.log(col("red","  Saldo insuficiente."));

    const desc = (await preguntar("  Concepto: ")).trim() || "Transferencia";
    origen.saldo  -= monto;
    destino.saldo += monto;
    registrarMovimiento(origen,  "transferencia enviada",   monto, `A ${destino.titular}: ${desc}`);
    registrarMovimiento(destino, "transferencia recibida",  monto, `De ${origen.titular}: ${desc}`);

    console.log(col("green", `\n  ✅ Transferencia de ${fmt(monto)} a ${destino.titular} exitosa.`));
    console.log(`  Tu saldo: ${col("green", bold(fmt(origen.saldo)))}`);
  }

  async function verExtracto() {
    cabecera();
    console.log(bold("\n  📄 Extracto de cuenta\n"));
    const cuenta = await autenticar();
    if (!cuenta) return;

    console.log(linea("-"));
    console.log(`  Titular: ${bold(cuenta.titular)}`);
    console.log(`  Cuenta:  ${cuenta.numero}   Tipo: ${TIPOS[cuenta.tipo]}`);
    console.log(`  Saldo:   ${col("green", bold(fmt(cuenta.saldo)))}`);
    console.log(linea("-"));
    console.log(bold("  Últimos movimientos:\n"));

    const movs = cuenta.movimientos.slice(-10).reverse();
    if (movs.length === 0) {
      console.log(col("dim","  Sin movimientos."));
    } else {
      movs.forEach(m => {
        const signo = m.tipo.includes("enviada") || m.tipo === "retiro" ? col("red","-") : col("green","+");
        const monto = (m.tipo.includes("enviada") || m.tipo === "retiro" ? col("red","  -") : col("green","  +")) + fmt(m.monto);
        console.log(`  ${col("dim", m.fecha.padEnd(22))} ${m.tipo.padEnd(26)} ${monto}`);
        console.log(`  ${col("dim","└ "+m.descripcion)}`);
      });
    }
    console.log();
  }

  async function listarCuentas() {
    cabecera();
    if (cuentas.length === 0) return console.log(col("dim","\n  Sin cuentas registradas.\n"));
    console.log(`\n  ${"#".padEnd(8)} ${"Titular".padEnd(22)} ${"Tipo".padEnd(14)} Saldo`);
    console.log(linea("-"));
    cuentas.forEach(c => {
      console.log(`  ${c.numero.padEnd(8)} ${c.titular.padEnd(22)} ${TIPOS[c.tipo].padEnd(14)} ${col("green", fmt(c.saldo))}`);
    });
    console.log();
  }

  return async function menu() {
    // Cuentas de muestra
    if (cuentas.length === 0) {
      cuentas.push({ numero:"000001", titular:"Valentina García", tipo:"ahorro",    saldo:1500000, pin:"1234", fechaCreacion:"01/01/2025",
        movimientos:[{ tipo:"depósito", monto:1500000, descripcion:"Apertura", fecha:"01/01/2025", saldo:1500000 }]});
      cuentas.push({ numero:"000002", titular:"Sebastián López",  tipo:"corriente", saldo:850000,  pin:"5678", fechaCreacion:"15/02/2025",
        movimientos:[{ tipo:"depósito", monto:850000,  descripcion:"Apertura", fecha:"15/02/2025", saldo:850000  }]});
      nextId = 3;
    }

    let salir = false;
    while (!salir) {
      cabecera();
      console.log(`\n  ${bold("1.")} Crear cuenta nueva`);
      console.log(`  ${bold("2.")} Depositar`);
      console.log(`  ${bold("3.")} Retirar`);
      console.log(`  ${bold("4.")} Transferir`);
      console.log(`  ${bold("5.")} Ver extracto`);
      console.log(`  ${bold("6.")} Listar todas las cuentas`);
      console.log(`  ${bold("0.")} Volver al menú principal`);
      console.log(linea());
      console.log(col("dim","  Cuentas de prueba: 000001 PIN:1234 / 000002 PIN:5678"));
      console.log(linea());
      const op = (await preguntar("  Opción: ")).trim();
      switch (op) {
        case "1": await crearCuenta();    await pausar(); break;
        case "2": await depositar();      await pausar(); break;
        case "3": await retirar();        await pausar(); break;
        case "4": await transferir();     await pausar(); break;
        case "5": await verExtracto();    await pausar(); break;
        case "6": await listarCuentas();  await pausar(); break;
        case "0": salir = true; break;
        default:  console.log(col("red","  Opción inválida.")); await pausar();
      }
    }
  };
})();


// ═══════════════════════════════════════════════════════════════
//  MENÚ PRINCIPAL
// ═══════════════════════════════════════════════════════════════
async function menuPrincipal() {
  while (true) {
    limpiar();
    console.log("\n" + linea("═"));
    console.log(centrar(col("cyan", bold("  🚀  PROYECTOS JS FUNCIONALES  🚀  "))));
    console.log(linea("═"));
    console.log(centrar(col("dim","  4 aplicaciones completas en Node.js  ")));
    console.log(linea());
    console.log(`\n  ${col("cyan",   bold("1."))}  ✅  Gestor de Tareas     ${col("dim","(To-Do App)")}`);
    console.log(`  ${col("yellow",  bold("2."))}  🛒  Carrito de Compras   ${col("dim","(E-commerce)")}`);
    console.log(`  ${col("magenta", bold("3."))}  🎓  Sistema Académico    ${col("dim","(Estudiantes y notas)")}`);
    console.log(`  ${col("green",   bold("4."))}  🏦  Banco Digital        ${col("dim","(Billetera)")}`);
    console.log(`\n  ${col("red",   bold("0."))}  Salir`);
    console.log("\n" + linea("═") + "\n");

    const op = (await preguntar("  Elige una aplicación: ")).trim();
    switch (op) {
      case "1": await todo();    break;
      case "2": await tienda();  break;
      case "3": await colegio(); break;
      case "4": await banco();   break;
      case "0":
        limpiar();
        console.log(col("cyan", bold("\n  ¡Hasta luego! Sigue practicando JS. 🚀\n")));
        rl.close();
        process.exit(0);
      default:
        console.log(col("red","\n  Opción inválida.")); await pausar();
    }
  }
}

menuPrincipal().catch(err => { console.error(err); rl.close(); });
