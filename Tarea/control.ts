import PromptSync from "prompt-sync";
const prompt = PromptSync(); // Inicializa prompt-sync para entrada de usuario
import { creartarea } from "../Tarea/lista";

export function agregarTarea() {
    console.clear();

    console.log("═══════════════════════════════");
    console.log("        AGREGAR NUEVA TAREA     ");
    console.log("═══════════════════════════════");

    // --- Título (obligatorio)
    let titulo;
    while (true) {
        titulo = prompt("Ingrese el título de la tarea: ").trim();
        if (titulo !== "") break;
        console.log("El título no puede estar vacío. Intente nuevamente.");
    }

    // --- Descripción (obligatoria)
    let descripcion;
    while (true) {
        descripcion = prompt("Ingrese la descripción de la tarea: ").trim();
        if (descripcion !== "") break;
        console.log("La descripción no puede estar vacía. Intente nuevamente.");
    }

    // --- Estado (opcional)
    const estadosValidos = ["pendiente", "en progreso", "completada"];
    let estado;
    while (true) {
        estado = prompt("Ingrese el estado de la tarea (pendiente, en progreso, completada) [opcional]: ").trim().toLowerCase();
        if (estado === "") {
            estado = "(Sin información)";
            break;
        }
        if (estadosValidos.includes(estado)) break;
        console.log("Estado inválido. Debe ser 'pendiente', 'en progreso' o 'completada'.");
    }

    // --- Fecha de vencimiento (opcional)
    let vencimientoInput = prompt("Ingrese la fecha de vencimiento de la tarea (YYYY-MM-DD) [opcional]: ").trim();
    let vencimiento: Date | undefined;
    if (vencimientoInput === "") {
        vencimiento = undefined;
    } else {
        const fecha = new Date(vencimientoInput);
        if (isNaN(fecha.getTime())) {
            console.log("Fecha inválida. Se guardará como sin fecha.");
            vencimiento = undefined;
        } else {
            vencimiento = fecha;
        }
    }

    // --- Dificultad (opcional)
    let dificultadInput = prompt("Ingrese la dificultad de la tarea (1-5) [opcional]: ").trim();
    let dificultad: number;
    if (dificultadInput === "") {
        dificultad = 0; // Valor por defecto si no se ingresa nada
    } else {
        dificultad = parseInt(dificultadInput);
        if (isNaN(dificultad) || dificultad < 1 || dificultad > 5) {
            console.log("Dificultad inválida. Se guardará como 0.");
            dificultad = 0;
        }
    }

    // --- Crear la tarea usando la función importada
    creartarea(titulo, descripcion, estado, vencimiento, dificultad);

    // --- Mensaje final decorado
    console.log("═══════════════════════════════");
    console.log("       TAREA AGREGADA         ");
    console.log("═══════════════════════════════");
}