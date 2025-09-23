"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.agregarTarea = agregarTarea;
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const prompt = (0, prompt_sync_1.default)(); // Inicializa prompt-sync para entrada de usuario
const lista_1 = require("../Tarea/lista");
function agregarTarea() {
    console.clear();
    console.log("═══════════════════════════════");
    console.log("        AGREGAR NUEVA TAREA     ");
    console.log("═══════════════════════════════");
    // --- Título (obligatorio)
    let titulo;
    while (true) {
        titulo = prompt("Ingrese el título de la tarea: ").trim();
        if (titulo !== "")
            break;
        console.log("El título no puede estar vacío. Intente nuevamente.");
    }
    // --- Descripción (obligatoria)
    let descripcion;
    while (true) {
        descripcion = prompt("Ingrese la descripción de la tarea: ").trim();
        if (descripcion !== "")
            break;
        console.log("La descripción no puede estar vacía. Intente nuevamente.");
    }
    // --- Estado (opcional)
    const estadosValidos = ["pendiente", "en progreso", "completada"];
    let estado;
    while (true) {
        estado = prompt("Ingrese el estado de la tarea (pendiente, en progreso, completada) [opcional]: ").trim().toLowerCase();
        if (estado === "") {
            estado = "(Sin información)";
            break;
        }
        if (estadosValidos.includes(estado))
            break;
        console.log("Estado inválido. Debe ser 'pendiente', 'en progreso' o 'completada'.");
    }
    // --- Fecha de vencimiento (opcional)
    let vencimientoInput = prompt("Ingrese la fecha de vencimiento de la tarea (YYYY-MM-DD) [opcional]: ").trim();
    let vencimiento;
    if (vencimientoInput === "") {
        vencimiento = undefined;
    }
    else {
        const fecha = new Date(vencimientoInput);
        if (isNaN(fecha.getTime())) {
            console.log("Fecha inválida. Se guardará como sin fecha.");
            vencimiento = undefined;
        }
        else {
            vencimiento = fecha;
        }
    }
    // --- Dificultad (opcional)
    let dificultadInput = prompt("Ingrese la dificultad de la tarea (1-5) [opcional]: ").trim();
    let dificultad;
    if (dificultadInput === "") {
        dificultad = 0; // Valor por defecto si no se ingresa nada
    }
    else {
        dificultad = parseInt(dificultadInput);
        if (isNaN(dificultad) || dificultad < 1 || dificultad > 5) {
            console.log("Dificultad inválida. Se guardará como 0.");
            dificultad = 0;
        }
    }
    // --- Crear la tarea usando la función importada
    (0, lista_1.creartarea)(titulo, descripcion, estado, vencimiento, dificultad);
    // --- Mensaje final decorado
    console.log("═══════════════════════════════");
    console.log("       TAREA AGREGADA         ");
    console.log("═══════════════════════════════");
}
