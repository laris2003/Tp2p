
export type tarea={
    titulo:string,
    descripcion:string,
    estado:string,
    vencimiento: Date | undefined,
    dificultad:number,
    creacion: Date,
    ultimaedicion: Date
};  //definicion del tipo tarea, que es un nuevo tipo de dato


 export function creartarea(titulo:string, descripcion:string,estado:string,vencimiento: Date | undefined,
 dificultad:number): void{
    const tarea:tarea={
        titulo:titulo,
        descripcion:descripcion,    
        estado:estado,
        vencimiento:vencimiento,
        dificultad:dificultad,
        creacion:new Date(),
        ultimaedicion:new Date()    };//creo la tarea con los datos que me pasan por parametro
agregartarea(tarea);
 };

export const listatareas: tarea[]=[];

export function agregartarea(tarea:tarea):void{
    listatareas.push(tarea);//agrego la tarea a la lista de tareas
};


