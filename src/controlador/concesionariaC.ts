import { Concesionaria } from "../entidades/concesionaria";

let Concesionarias: Concesionaria[] = [
    { NIF: "004KD12", nombre: "Ruedas del Sol", direccion: "Calle Flores 321, Ciudad D" },
    { NIF: "005TL34", nombre: "AutoExpress", direccion: "Avenida Central 654, Ciudad E" },
    { NIF: "006PX56", nombre: "MotorHouse", direccion: "Boulevard Norte 987, Ciudad F" },
    { NIF: "007GH78", nombre: "CarCenter", direccion: "Calle Lago 111, Ciudad G" },
    { NIF: "008LM90", nombre: "DriveWay", direccion: "Avenida Sur 222, Ciudad H" }

];

export function obtenerConcesionaria(): Concesionaria[] {
    return Concesionarias;
}

export function obtenerConcesionariaPorNIF(NIF: string): Concesionaria | undefined {
    return Concesionarias.find(concesionaria => concesionaria.NIF === NIF);
}