import PromptSync from "prompt-sync";
const prompt = PromptSync(); // Inicializa prompt-sync para entrada de usuario

import { verencurso } from "../Control/verencurso";
import { verpendiente } from "../Control/verpendiente";
import { vertodaslastareas } from "../Control/vertodaslastareas";
import { verterminadas } from "../Control/verterminadas";

let op: number=0;

export function verttareas():void{
do{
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

op = parseInt(prompt("Ingrese una opción (1-5): "));//transformo la entrada en numero
switch(op){
    case 1: 
        console.log("Ver todas las tareas");
        vertodaslastareas();
        break;                                                                  
    case 2:
        console.log("Pendientes");
        verpendiente();
        break;  
    case 3:
        console.log("En curso");
        verencurso();
        break;
    case 4:
        console.log("Terminadas");
        verterminadas();
        break;  
    case 5:
        console.log("Volver al menú principal");
    
        return;
    default:
        console.log("Opción inválida, por favor ingrese un número entre 1 y 5.");
        break;  
};       



}while(op!==5);
};