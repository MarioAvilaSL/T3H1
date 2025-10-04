import { Venta } from "../entidades/venta";
import { obtenerAutomovilPorBastidor } from "./automovilC";
import { ExtrasList } from "./extrasC";
import { actualizarAutomovil } from "./automovilC";

export let Ventas: Venta[] = []; 

const ventasGuardadas = localStorage.getItem("ventasGuardadas");

if (ventasGuardadas) {
    Ventas = JSON.parse(ventasGuardadas);
} else {
    Ventas = [
        { ID_Venta: 1, fechaVenta: new Date('2025-01-10'), fechaEntrega: new Date('2025-02-10'), tipoVendedor: "Concesionaria", vendedor: "0701122334", automovilBastidor: 1, ID_Extras: [1, 5], tipoPago: "Efectivo", precioFinal: 23820, matricula: "XYZ1234", solicitud: false },
        { ID_Venta: 2, fechaVenta: new Date('2025-03-15'), fechaEntrega: new Date('2025-04-15'), tipoVendedor: "Servicio Oficial", vendedor: "004KD12", automovilBastidor: 5, ID_Extras: [2, 9, 10], tipoPago: "Tarjeta", precioFinal: 27050, matricula: "ABC5678", solicitud: true },
        { ID_Venta: 3, fechaVenta: new Date('2025-05-20'), fechaEntrega: new Date('2025-06-20'), tipoVendedor: "Concesionaria", vendedor: "0702233445", automovilBastidor: 3, ID_Extras: [3, 4], tipoPago: "Efectivo", precioFinal: 33000, matricula: "DEF9012", solicitud: false },
        { ID_Venta: 4, fechaVenta: new Date('2025-07-12'), fechaEntrega: new Date('2025-08-12'), tipoVendedor: "Servicio Oficial", vendedor: "005TL34", automovilBastidor: 7, ID_Extras: [6, 8], tipoPago: "Tarjeta", precioFinal: 47730, matricula: "GHI3456", solicitud: true },
        { ID_Venta: 5, fechaVenta: new Date('2025-08-05'), fechaEntrega: new Date('2025-09-05'), tipoVendedor: "Concesionaria", vendedor: "0703344556", automovilBastidor: 2, ID_Extras: [1, 3, 7], tipoPago: "Efectivo", precioFinal: 23000, matricula: "JKL6789", solicitud: false },
        { ID_Venta: 6, fechaVenta: new Date('2025-09-22'), fechaEntrega: new Date('2025-10-22'), tipoVendedor: "Servicio Oficial", vendedor: "006PX56", automovilBastidor: 9, ID_Extras: [2, 5, 10], tipoPago: "Tarjeta", precioFinal: 39370, matricula: "MNO4321", solicitud: true }

    ];
    localStorage.setItem("ventasGuardadas", JSON.stringify(Ventas));
}

export function insertarVenta(venta: Venta): void {
    const auto = obtenerAutomovilPorBastidor(venta.automovilBastidor);
    if (!auto) {
        console.error("Automóvil no encontrado");
        return;
    }
    
    
    const maxId = Ventas.length > 0 ? Math.max(...Ventas.map(v => v.ID_Venta)) : 0;
    venta.ID_Venta = maxId + 1;

    const extras: number[] = venta.ID_Extras || [];
    venta.precioFinal = calcularPrecioFinal(venta.automovilBastidor, extras);

    if (auto.stock && auto.stock > 0) {
        auto.stock -= 1; 
        venta.solicitud = false;
        actualizarAutomovil(auto); 
    } else {
        venta.solicitud = true; 
    }

    Ventas.push(venta);
    localStorage.setItem("ventasGuardadas", JSON.stringify(Ventas));
}

export function obtenerVentas(): Venta[] {
    return Ventas; 
}

export function comprobarExtrasVenta(venta: Venta): boolean {
    const auto = obtenerAutomovilPorBastidor(venta.automovilBastidor);
    if (!auto) return false;

    const esValido = venta.ID_Extras?.every(extraId => {
        const extra = ExtrasList.find(e => e.ID === extraId);
        return !extra || !auto.equipamiento.includes(extra.nombre);
    });
    
    return esValido ?? true; 
}

export function calcularPrecioFinal(bastidorInput: number, extrasInput: number[]): number {
    const auto = obtenerAutomovilPorBastidor(bastidorInput);
    if (!auto) return 0;

    let precioFinal = auto.precio;

    if (auto.descuento && auto.descuento > 0) {
        precioFinal -= (precioFinal * auto.descuento) / 100;
    }

    extrasInput.forEach(extraId => {
        const extra = ExtrasList.find(e => e.ID === extraId);
        if (extra) {
            precioFinal += extra.precio;
        }
    });
    return precioFinal;
}

export function obtenerVentaPorID(id: number): Venta | undefined {
    return Ventas.find(venta => venta.ID_Venta === id);
}

export function actualizarVenta(ventaActualizada: Venta): void {
    const index = Ventas.findIndex(v => v.ID_Venta === ventaActualizada.ID_Venta);

    if (index !== -1) {
        Ventas[index] = ventaActualizada;
        
        localStorage.setItem("ventasGuardadas", JSON.stringify(Ventas));
        
        console.log(`Venta ID ${ventaActualizada.ID_Venta} actualizada correctamente.`);
    } else {
        console.error(`Error: No se encontró la venta con ID ${ventaActualizada.ID_Venta} para actualizar.`);
    }
}