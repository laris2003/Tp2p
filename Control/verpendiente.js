"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verpendiente = verpendiente;
const lista_1 = require("../Tarea/lista");
function verpendiente() {
    for (let i = 0; i < lista_1.listatareas.length; i++) {
        if (lista_1.listatareas[i]?.estado === "Pendiente") { //? si existe antes de comparar
            console.log("Tarea pendiente:");
            console.log(lista_1.listatareas[i]);
        }
    }
}
