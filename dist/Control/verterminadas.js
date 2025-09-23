"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verterminadas = verterminadas;
const lista_1 = require("../Tarea/lista");
function verterminadas() {
    var _a;
    for (let i = 0; i < lista_1.listatareas.length; i++) {
        if (((_a = lista_1.listatareas[i]) === null || _a === void 0 ? void 0 : _a.estado) === "Terminada") { //? si existe antes de comparar
            console.log("Tarea terminada:");
            console.log(lista_1.listatareas[i]);
        }
    }
}
