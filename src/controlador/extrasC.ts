import { Extras } from "../entidades/extras";

export let ExtrasList: Extras[] = [
    { ID: 1, nombre: "Bluetooth", precio: 120 },
    { ID: 2, nombre: "Pantalla táctil", precio: 350 },
    { ID: 3, nombre: "ABS", precio: 300 },
    { ID: 4, nombre: "Sensores de estacionamiento", precio: 250 },
    { ID: 5, nombre: "Aire acondicionado", precio: 450 },
    { ID: 6, nombre: "Control de crucero", precio: 600 },
    { ID: 7, nombre: "Airbag", precio: 80 },
    { ID: 8, nombre: "Cámara de reversa", precio: 200 },
    { ID: 9, nombre: "Asistente de carril", precio: 500 },
    { ID: 10, nombre: "Navegación GPS", precio: 1200 }

];

export function obtenerExtras(): Extras[] {
    return ExtrasList;
}

export function obtenerExtraPorID(id: number): Extras | undefined {
    return ExtrasList.find(extra => extra.ID === id);
}