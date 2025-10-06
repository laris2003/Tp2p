"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.editartarea = editartarea;
const lista_1 = require("../Tarea/lista");
const PromptSync = require("prompt-sync");
const prompt = PromptSync();
function editartarea(indice) {
    if (indice >= 0 && indice < lista_1.listatareas.length) {
        console.log("═══════════════════════════════");
        console.log("        MENÚ DE EDICIÓN       ");
        console.log("═══════════════════════════════");
        console.log("   1- Editar Título");
        console.log("   2- Editar Descripción");
        console.log("   3- Editar Estado");
        console.log("   4- Editar Vencimiento");
        console.log("═══════════════════════════════");
        let op = parseInt(prompt("Ingrese una opción (1-4): ")); //transformo la entrada en numero
        switch (op) {
            case 1:
                let nuevotitulo = prompt("Ingrese el nuevo título: ");
                lista_1.listatareas[indice].titulo = nuevotitulo;
                console.log("Título actualizado.");
                break;
            case 2:
                let nuevadescripcion = prompt("Ingrese la nueva descripción: ");
                lista_1.listatareas[indice].descripcion = nuevadescripcion;
                console.log("Descripción actualizada.");
                break;
            case 3:
                let nuevoestado = prompt("Ingrese el nuevo estado (Pendiente, En curso, Terminada): ");
                if (nuevoestado === "Pendiente" || nuevoestado === "En curso" || nuevoestado === "Terminada") {
                    lista_1.listatareas[indice].estado = nuevoestado;
                    console.log("Estado actualizado.");
                }
                else {
                    console.log("Estado inválido. No se realizaron cambios.");
                }
                break;
            case 4:
                const fechaInput = prompt("Ingrese la nueva fecha de vencimiento (YYYY-MM-DD) o deje vacío para sin fecha: ");
                let nuevavencimiento;
                if (fechaInput.trim() === "") {
                    nuevavencimiento = undefined;
                }
                else {
                    const fecha = new Date(fechaInput);
                    if (isNaN(fecha.getTime())) {
                        console.log("Fecha inválida. No se realizaron cambios.");
                        break;
                    }
                    nuevavencimiento = fecha;
                }
                lista_1.listatareas[indice].vencimiento = nuevavencimiento;
                console.log("Fecha de vencimiento actualizada.");
                break;
            default:
                console.log("Opción inválida, por favor ingrese un número entre 1 y 4.");
                break;
        }
    }
}
