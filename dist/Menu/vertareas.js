"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verttareas = verttareas;
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const prompt = (0, prompt_sync_1.default)(); // Inicializa prompt-sync para entrada de usuario
const verencurso_1 = require("../Control/verencurso");
const verpendiente_1 = require("../Control/verpendiente");
const vertodaslastareas_1 = require("../Control/vertodaslastareas");
const verterminadas_1 = require("../Control/verterminadas");
let op = 0;
function verttareas() {
    do {
        console.clear();
        console.log("═══════════════════════════════");
        console.log("        MENÚ DE TAREAS       ");
        console.log("═══════════════════════════════");
        console.log(" 1- Ver todas las tareas");
        console.log(" 2- Pendientes");
        console.log(" 3- En curso");
        console.log(" 4. Terminadas");
        console.log(" 5- Volver al menú principal");
        console.log("═══════════════════════════════");
        op = parseInt(prompt("Ingrese una opción (1-5): ")); //transformo la entrada en numero
        switch (op) {
            case 1:
                console.log("Ver todas las tareas");
                (0, vertodaslastareas_1.vertodaslastareas)();
                break;
            case 2:
                console.log("Pendientes");
                (0, verpendiente_1.verpendiente)();
                break;
            case 3:
                console.log("En curso");
                (0, verencurso_1.verencurso)();
                break;
            case 4:
                console.log("Terminadas");
                (0, verterminadas_1.verterminadas)();
                break;
            case 5:
                console.log("Volver al menú principal");
                return;
            default:
                console.log("Opción inválida, por favor ingrese un número entre 1 y 5.");
                break;
        }
        ;
    } while (op !== 5);
}
;
