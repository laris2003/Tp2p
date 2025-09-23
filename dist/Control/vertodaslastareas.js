"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.vertodaslastareas = vertodaslastareas;
exports.vertareas = vertareas;
const lista_1 = require("../Tarea/lista");
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const prompt = (0, prompt_sync_1.default)();
function vertodaslastareas() {
    var _a;
    console.log("Todas las tareas:");
    // Ordenar las tareas por título
    const tareasOrdenadas = [...lista_1.listatareas].sort((a, b) => a.titulo.localeCompare(b.titulo));
    for (let i = 0; i < tareasOrdenadas.length; i++) {
        console.log(`${i}. Título: ${(_a = tareasOrdenadas[i]) === null || _a === void 0 ? void 0 : _a.titulo}`);
    }
    let indice = parseInt(prompt("Ingrese el índice de la tarea que desea ver en detalle: "));
    vertareas(indice, tareasOrdenadas);
}
function vertareas(indice, tareas = lista_1.listatareas) {
    if (indice >= 0 && indice < tareas.length) {
        const tarea = tareas[indice];
        // Función auxiliar para mostrar un campo o "(Sin información)" si está vacío
        const mostrar = (campo) => campo && campo.trim() !== "" ? campo : "(Sin información)";
        // --- Función para convertir dificultad a estrellas
        const dificultadEstrellas = (dificultad) => {
            if (!dificultad)
                return "(Sin información)";
            return "★".repeat(dificultad) + "☆".repeat(5 - dificultad);
        };
        console.log("═══════════════════════════════");
        console.log("         DETALLES TAREA        ");
        console.log("═══════════════════════════════");
        console.log(`Título      : ${mostrar(tarea.titulo)}`);
        console.log(`Descripción : ${mostrar(tarea.descripcion)}`);
        console.log(`Estado      : ${mostrar(tarea.estado)}`);
        console.log(`Creación    : ${tarea.creacion}`);
        console.log(`Dificultad  : ${dificultadEstrellas(tarea.dificultad)}`);
        console.log("═══════════════════════════════");
        console.log("¿Desea editar algo?");
        console.log("1 - Sí");
        console.log("0 - No");
        console.log("═══════════════════════════════");
        let opcion = prompt("Ingrese una opcion: ");
        if (opcion === "1") {
            (0, editar_1.editartarea)(indice); // editarTarea(indice); // Descomenta si tienes la función
        }
    }
}
const editar_1 = require("../Control/editar");
