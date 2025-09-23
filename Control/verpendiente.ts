import { listatareas } from "../Tarea/lista";   

export function verpendiente():void{
    for(let i=0;i<listatareas.length;i++){
        if(listatareas[i]?.estado === "Pendiente"){//? si existe antes de comparar
            console.log("Tarea pendiente:");
            console.log(listatareas[i]);
        }       
    }   
}