import { Vendedor } from "../entidades/vendedor";

let Vendedores: Vendedor[] = [
    { cedula: "0701122334", nombre: "Carlos", apellido: "Ramirez" },
    { cedula: "0702233445", nombre: "Lucia", apellido: "Fernandez" },
    { cedula: "0703344556", nombre: "Diego", apellido: "Lopez" },
    { cedula: "0704455667", nombre: "Valentina", apellido: "Martinez" },
    { cedula: "0705566778", nombre: "Santiago", apellido: "Torres" },
    { cedula: "0706677889", nombre: "Camila", apellido: "Vargas" },
    { cedula: "0707788990", nombre: "Miguel", apellido: "Rojas" },
    { cedula: "0708899001", nombre: "Isabella", apellido: "Castro" }

];

export function obtenerVendedor(): Vendedor[] {
    return Vendedores;
}

export function obtenerVendedorPorCedula(cedula: string): Vendedor | undefined {
    return Vendedores.find(vendedor => vendedor.cedula === cedula);
}