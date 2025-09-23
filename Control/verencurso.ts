import { listatareas } from "../Tarea/lista";

export function verencurso():void{
    for(let i=0;i<listatareas.length;i++){
        if(listatareas[i]?.estado === "En curso"){//? si existe antes de comparar
            console.log("Tarea en curso:");
            console.log(listatareas[i]);
        }       
    }
}