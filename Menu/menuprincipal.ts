import PromptSync from "prompt-sync";
const prompt = PromptSync();
import { verttareas } from "./vertareas";
import { buscartsarea } from "./buscartarea";
import { creartarea } from "../Tarea/lista";
import { agregarTarea } from "../Tarea/control";
import { listatareas } from "../Tarea/lista";

export function menuprincipal():void{
let op: number = 0;



do{
console.log("╔════════════════════════════════╗");
console.log("║         MENÚ PRINCIPAL       ║");
console.log("╠════════════════════════════════╣");
console.log("║ 1 Ver tarea                 ║");
console.log("║ 2 Buscar tareas             ║");
console.log("║ 3 Agregar tarea             ║");
console.log("║ 4 Salir del programa        ║");
console.log("╚════════════════════════════════╝");

op = parseInt(prompt("Ingrese una opción (1-4): "));
switch(op){
    case 1:
        if(listatareas.length === 0){
            console.log("No hay tareas. Primero agregue una tarea para poder verlas.");
        } else {
            console.log("Ver tarea");
            verttareas();
        }
        break;      
    case 2:
        if(listatareas.length === 0){
            console.log("No hay tareas. Primero agregue una tarea para poder buscar.");
        } else {
            console.log("Buscar tarea");
            buscartsarea();
        }
        break;
    case 3:
        console.log("Agregar tarea");
       agregarTarea();
        break;  
    case 4:
        console.log("Salir del programa");
        break;
    default:
        console.log("Opción inválida, por favor ingrese un número entre 1 y 4.");
        break;
}
} while(op !== 4);

};
