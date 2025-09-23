import PromptSync from "prompt-sync";
const prompt = PromptSync();
import { verttareas } from "./vertareas";
import { buscartsarea } from "./buscartarea";
import { creartarea } from "../Tarea/lista";
import { agregarTarea } from "../Tarea/control";

export function menuprincipal():void{
let op: number = 0;



do{
console.log("╔════════════════════════════════╗");
console.log("║         MENÚ PRINCIPAL       ║");
console.log("╠════════════════════════════════╣");
console.log("║   Ver tarea                 ║");
console.log("║   Buscar tareas             ║");
console.log("║   Agregar tarea             ║");
console.log("║   Salir del programa        ║");
console.log("╚════════════════════════════════╝");

op = parseInt(prompt("Ingrese una opción (1-4): "));
switch(op){
    case 1:
        console.log("Ver tarea");
        verttareas();
        break;      
    case 2:
        console.log("Buscar tarea");
        buscartsarea();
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
