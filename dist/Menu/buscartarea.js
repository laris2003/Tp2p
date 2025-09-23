"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buscartsarea = buscartsarea;
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const prompt = (0, prompt_sync_1.default)();
const lista_1 = require("../Tarea/lista");
function buscartsarea() {
    var _a;
    let nombre = prompt("Ingrese el nombre de la tarea a buscar: ");
    for (let i = 0; i < lista_1.listatareas.length; i++) {
        if (((_a = lista_1.listatareas[i]) === null || _a === void 0 ? void 0 : _a.titulo) === nombre) { //? si existe antes de comparar
            console.log("Tarea encontrada:");
            console.log(lista_1.listatareas[i]);
            return;
        }
    }
}
;
