import { Automovil } from "../entidades/automovil";

export let Automoviles: Automovil[] = [];

export function cargarAutomovilesDesdeLocalStorage(): void {
    const automovilesGuardados = localStorage.getItem("automovilesGuardados");

    if (automovilesGuardados) {
        try {
            const parsed = JSON.parse(automovilesGuardados);
            Automoviles = parsed
                .filter((a: any) => a.marca && a.modelo)
                .map((a: any) => ({
                    bastidor: a.bastidor ?? 0,
                    marca: a.marca ?? "Desconocida",
                    modelo: a.modelo ?? "Desconocido",
                    precio: a.precio ?? 0,
                    descuento: a.descuento ?? 0,
                    fichaTecnica: a.fichaTecnica ?? "No disponible",
                    equipamiento: Array.isArray(a.equipamiento) ? a.equipamiento : [],
                    stock: a.stock ?? 0
                }));
        } catch (error) {
            console.error("Error al leer vehículos de localStorage:", error);
            Automoviles = [];
            localStorage.setItem("automovilesGuardados", JSON.stringify([]));
        }
    } else {
        Automoviles = [
            { bastidor: 1, marca: "Mazda", modelo: "3", precio: 23000, descuento: 10, fichaTecnica: "Sedán compacto", equipamiento: ["Airbag", "ABS", "Pantalla táctil"], stock: 12 },
            { bastidor: 2, marca: "Nissan", modelo: "Altima", precio: 27000, descuento: 5, fichaTecnica: "Sedán mediano", equipamiento: ["Airbag", "ABS", "Cámara 360°"], stock: 8 },
            { bastidor: 3, marca: "Kia", modelo: "Sportage", precio: 32000, descuento: 20, fichaTecnica: "SUV compacto", equipamiento: ["Airbag", "ABS", "Asistente de carril"], stock: 6 },
            { bastidor: 4, marca: "Hyundai", modelo: "Tucson", precio: 35000, descuento: 0, fichaTecnica: "SUV mediano", equipamiento: ["Airbag", "ABS", "Navegación GPS"], stock: 3 },
            { bastidor: 5, marca: "Volkswagen", modelo: "Golf", precio: 24000, descuento: 15, fichaTecnica: "Hatchback compacto", equipamiento: ["Airbag", "ABS", "Bluetooth"], stock: 10 },
            { bastidor: 6, marca: "BMW", modelo: "320i", precio: 45000, descuento: 5, fichaTecnica: "Sedán deportivo", equipamiento: ["Airbag", "ABS", "Control de crucero adaptativo"], stock: 4 },
            { bastidor: 7, marca: "Audi", modelo: "A4", precio: 47000, descuento: 0, fichaTecnica: "Sedán mediano", equipamiento: ["Airbag", "ABS", "Navegación GPS"], stock: 7 },
            { bastidor: 8, marca: "Mercedes-Benz", modelo: "GLA", precio: 52000, descuento: 10, fichaTecnica: "SUV compacto", equipamiento: ["Airbag", "ABS", "Cámara de reversa"], stock: 5 },
            { bastidor: 9, marca: "Toyota", modelo: "RAV4", precio: 38000, descuento: 0, fichaTecnica: "SUV mediano", equipamiento: ["Airbag", "ABS", "Bluetooth"], stock: 9 },
            { bastidor: 10, marca: "Honda", modelo: "CR-V", precio: 36000, descuento: 15, fichaTecnica: "SUV mediano", equipamiento: ["Airbag", "ABS", "Pantalla táctil"], stock: 6 }

        ];
        localStorage.setItem("automovilesGuardados", JSON.stringify(Automoviles));
    }
}

cargarAutomovilesDesdeLocalStorage();

export function insertarAutomovil(automovil: Automovil): void {
    Automoviles.push(automovil);
    localStorage.setItem("automovilesGuardados", JSON.stringify(Automoviles));
}

export function actualizarAutomovil(automovilActualizado: Automovil): void {
    const index = Automoviles.findIndex(auto => auto.bastidor === automovilActualizado.bastidor);
    if (index !== -1) {
        Automoviles[index] = automovilActualizado;
        localStorage.setItem("automovilesGuardados", JSON.stringify(Automoviles));
    } else {
        console.error("Automóvil no encontrado para actualizar");
    }
}

export function eliminarAutomovil(bastidor: number): boolean {
    const initialLength = Automoviles.length;
    const automovilesActualizados = Automoviles.filter(auto => auto.bastidor !== bastidor);

    if (automovilesActualizados.length < initialLength) {
        Automoviles = automovilesActualizados;
        localStorage.setItem("automovilesGuardados", JSON.stringify(Automoviles));
        return true;
    }
    return false;
}

export function obtenerAutomoviles(): Automovil[] {
    return Automoviles;
}

export function obtenerAutomovilPorBastidor(bastidor: number): Automovil | undefined {
    return Automoviles.find(auto => auto.bastidor === bastidor);
}
