"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listatareas = void 0;
exports.creartarea = creartarea;
exports.agregartarea = agregartarea;
function creartarea(titulo, descripcion, estado, vencimiento, dificultad) {
    const tarea = {
        titulo: titulo,
        descripcion: descripcion,
        estado: estado,
        vencimiento: vencimiento,
        dificultad: dificultad,
        creacion: new Date(),
        ultimaedicion: new Date()
    }; //creo la tarea con los datos que me pasan por parametro
    agregartarea(tarea);
}
;
exports.listatareas = [];
function agregartarea(tarea) {
    exports.listatareas.push(tarea); //agrego la tarea a la lista de tareas
}
;
