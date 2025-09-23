import { listatareas,tarea } from "../Tarea/lista";

import PromptSync from "prompt-sync";
const prompt = PromptSync();

export function vertodaslastareas():void{
    console.log("Todas las tareas:");
    // Ordenar las tareas por título
    const tareasOrdenadas = [...listatareas].sort((a, b) => a.titulo.localeCompare(b.titulo));
    for(let i=0;i<tareasOrdenadas.length;i++){
        console.log(`${i}. Título: ${tareasOrdenadas[i]?.titulo}`);
    }
    let indice:number=parseInt(prompt("Ingrese el índice de la tarea que desea ver en detalle: "));
    vertareas(indice, tareasOrdenadas);
}

export function vertareas(indice:number, tareas:tarea[] = listatareas):void{
    if(indice>=0 && indice<tareas.length){
        const tarea:tarea = tareas[indice]!;
        // Función auxiliar para mostrar un campo o "(Sin información)" si está vacío
        const mostrar = (campo: string) => campo && campo.trim() !== "" ? campo : "(Sin información)";

        // --- Función para convertir dificultad a estrellas
        const dificultadEstrellas = (dificultad: number) => {
            if (!dificultad) return "(Sin información)";
            return "★".repeat(dificultad) + "☆".repeat(5 - dificultad);
        };

        console.log("═══════════════════════════════");
        console.log("         DETALLES TAREA        ");
        console.log("═══════════════════════════════");
        console.log(`Título      : ${mostrar(tarea.titulo)}`);
        console.log(`Descripción : ${mostrar(tarea.descripcion)}`);
        console.log(`Estado      : ${mostrar(tarea.estado)}`);
        console.log(`Creación    : ${tarea.creacion}`);
        console.log(`Dificultad  : ${dificultadEstrellas(tarea.dificultad)}`);
        console.log("═══════════════════════════════");
        console.log("¿Desea editar algo?");
        console.log("1 - Sí");
        console.log("0 - No");
        console.log("═══════════════════════════════");

        let opcion = prompt("Ingrese una opcion: ");
        if(opcion === "1") {
            editartarea(indice);// editarTarea(indice); // Descomenta si tienes la función
        }
    }
}
import { editartarea } from "../Control/editar";