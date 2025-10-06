"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.menuprincipal = menuprincipal;
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const prompt = (0, prompt_sync_1.default)();
const vertareas_1 = require("./vertareas");
const buscartarea_1 = require("./buscartarea");
const control_1 = require("../Tarea/control");
const lista_1 = require("../Tarea/lista");
function menuprincipal() {
    let op = 0;
    do {
        console.log("╔════════════════════════════════╗");
        console.log("║         MENÚ PRINCIPAL       ║");
        console.log("╠════════════════════════════════╣");
        console.log("║ 1 Ver tarea                 ║");
        console.log("║ 2 Buscar tareas             ║");
        console.log("║ 3 Agregar tarea             ║");
        console.log("║ 4 Salir del programa        ║");
        console.log("╚════════════════════════════════╝");
        op = parseInt(prompt("Ingrese una opción (1-4): "));
        switch (op) {
            case 1:
                if (lista_1.listatareas.length === 0) {
                    console.log("No hay tareas. Primero agregue una tarea para poder verlas.");
                }
                else {
                    console.log("Ver tarea");
                    (0, vertareas_1.verttareas)();
                }
                break;
            case 2:
                if (lista_1.listatareas.length === 0) {
                    console.log("No hay tareas. Primero agregue una tarea para poder buscar.");
                }
                else {
                    console.log("Buscar tarea");
                    (0, buscartarea_1.buscartsarea)();
                }
                break;
            case 3:
                console.log("Agregar tarea");
                (0, control_1.agregarTarea)();
                break;
            case 4:
                console.log("Salir del programa");
                break;
            default:
                console.log("Opción inválida, por favor ingrese un número entre 1 y 4.");
                break;
        }
    } while (op !== 4);
}
;
