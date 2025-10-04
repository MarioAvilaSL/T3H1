import '../style.css'
import { obtenerVentas } from '../controlador/ventaC';
import { obtenerConcesionariaPorNIF } from '../controlador/concesionariaC';
import { obtenerExtras } from '../controlador/extrasC';
import { obtenerVendedorPorCedula } from '../controlador/vendedorC';
import { obtenerAutomovilPorBastidor } from '../controlador/automovilC';
import { Venta } from '../entidades/venta';
import { Automovil } from '../entidades/automovil';

const contenedorTabla = document.getElementById("ventas-table") as HTMLElement;

function crearFila(ventas: Venta, automovil: Automovil, extras: string[], vendedor: string): string {

    const opcionesFormato: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit', year: 'numeric' };

    const fechaVentaFormateada = new Date(ventas.fechaVenta).toLocaleDateString('es-ES', opcionesFormato);
    
    const fechaEntregaFormateada = new Date(ventas.fechaEntrega).toLocaleDateString('es-ES', opcionesFormato);

    let equipamientoExtra = !ventas.ID_Extras ? "Sin equipamientos extras" : `${extras.map(item => `<li>${item}</li>`).join('')}`;
    let bajoPedido = ventas.solicitud === true ? "Si" : "No";


    return `
    <tr class="border-b hover:bg-gray-50" id="fila-${ventas.ID_Venta}">
    <td class="border border-gray-300 px-4 py-2">${ventas.ID_Venta}</td>
        <td class="border border-gray-300 px-4 py-2">${fechaVentaFormateada}</td>
        <td class="border border-gray-300 px-4 py-2">${fechaEntregaFormateada}</td>
        <td class="border border-gray-300 px-4 py-2">${ventas.tipoVendedor}</td>
        <td class="border border-gray-300 px-4 py-2">${vendedor}</td>
        <td class="border border-gray-300 px-4 py-2">${automovil.marca}</td>
        <td class="border border-gray-300 px-4 py-2">${automovil.modelo}</td>
        <td class="border border-gray-300 px-4 py-2">
            <ul class="list-disc pl-5 text-gray-700">
                ${equipamientoExtra}
            </ul>
        </td>
        <td class="border border-gray-300 px-4 py-2">${ventas.matricula}</td>
        <td class="border border-gray-300 px-4 py-2">${bajoPedido}</td>
        <td class="border border-gray-300 px-4 py-2">${ventas.tipoPago}</td>
        <td class="border border-gray-300 px-4 py-2">${ventas.precioFinal}</td>

        <td class="border border-gray-300 px-4 py-2">
            <div class="flex space-x-2">
                <button class="button-actualizar bg-yellow-500 text-white py-1 px-3 rounded-full font-semibold hover:bg-yellow-400" data-ventas="${ventas.ID_Venta}">
                    Actualizar
                </button>
            </div>
        </td>
    </tr>`;
}

function cargarVentas() {
    const ventas = obtenerVentas(); 
    const extras = obtenerExtras(); 



    contenedorTabla.innerHTML = "";
    ventas.forEach(venta => {
        const automovil = obtenerAutomovilPorBastidor(venta.automovilBastidor);

        let vendedor: string | undefined;
        if (venta.tipoVendedor === "Concesionaria") {
            const vendedorObj = obtenerVendedorPorCedula(venta.vendedor);
            vendedor = vendedorObj ? `${vendedorObj.nombre} ${vendedorObj.apellido}` : 'Vendedor No Encontrado';
        } else {
            const concesionariaObj = obtenerConcesionariaPorNIF(venta.vendedor);
            vendedor = concesionariaObj ? concesionariaObj.nombre : 'Servicio Oficial No Encontrado';
        }


        let nombresExtras: string[] = [];
        
        if (venta.ID_Extras && venta.ID_Extras.length > 0) {
            nombresExtras = venta.ID_Extras
                .map(extraId => {
                    const extraEncontrado = extras.find(extra => extra.ID === extraId);
                    return extraEncontrado ? extraEncontrado.nombre : `Extra ID ${extraId} no encontrado`;
                })
                .filter(nombre => nombre);
        }

        if (automovil && vendedor) {
            const fila = crearFila(venta, automovil, nombresExtras, vendedor);
            contenedorTabla.innerHTML += fila;
        } else {
            console.error(`Error: Venta ID ${venta.ID_Venta} tiene datos inconsistentes (Automóvil con Bastidor ${venta.automovilBastidor} no encontrado o Vendedor indefinido).`);
        }
    });

    document.querySelectorAll('.button-actualizar').forEach((button) => {
        button.addEventListener('click', function (this: HTMLButtonElement) {
            const idVenta = this.getAttribute('data-ventas'); // Usamos data-ventas
            
            const ventaAEditar = obtenerVentas().find(v => v.ID_Venta === parseInt(idVenta!));

            if(ventaAEditar){
                const bastidor = ventaAEditar.automovilBastidor;
                window.location.href = `/src/paginas/formVenta.html?idVenta=${idVenta}&bastidor=${bastidor}`; 
            } else {
                alert('Venta no encontrada para edición.');
            }
        });
    });
}

window.onload = cargarVentas;

