import PromptSync from "prompt-sync";
const prompt = PromptSync();

import { listatareas } from "../Tarea/lista";

export function buscartsarea():void{
let nombre:string=prompt("Ingrese el nombre de la tarea a buscar: ");
for(let i=0;i<listatareas.length;i++){
    if(listatareas[i]?.titulo === nombre){//? si existe antes de comparar
        console.log("Tarea encontrada:");
        console.log(listatareas[i]);
        return;
    }
}       
};
