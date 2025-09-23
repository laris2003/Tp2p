"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verterminadas = verterminadas;
const lista_1 = require("../Tarea/lista");
function verterminadas() {
    for (let i = 0; i < lista_1.listatareas.length; i++) {
        if (lista_1.listatareas[i]?.estado === "Terminada") { //? si existe antes de comparar
            console.log("Tarea terminada:");
            console.log(lista_1.listatareas[i]);
        }
    }
}
