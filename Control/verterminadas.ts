import { listatareas } from "../Tarea/lista";

export function verterminadas():void{
for(let i=0;i<listatareas.length;i++){
    if(listatareas[i]?.estado === "Terminada"){//? si existe antes de comparar
        console.log("Tarea terminada:");
        console.log(listatareas[i]);
    }
}
}
