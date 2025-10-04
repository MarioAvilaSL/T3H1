import '../style.css'
import { obtenerAutomoviles, eliminarAutomovil } from "../controlador/automovilC"; 
import { Automovil } from "../entidades/automovil";

const contenedorTabla = document.getElementById("vehiculos-table") as HTMLElement;

function crearFila(vehiculo: Automovil): string {
    return `
    <tr class="border-b hover:bg-gray-50" id="fila-${vehiculo.bastidor}">
        <td class="border border-gray-300 px-4 py-2">${vehiculo.bastidor ?? '-'}</td>
        <td class="border border-gray-300 px-4 py-2">${vehiculo.marca ?? '-'}</td>
        <td class="border border-gray-300 px-4 py-2">${vehiculo.modelo ?? '-'}</td>
        <td class="border border-gray-300 px-4 py-2">$${vehiculo.precio ?? 0}</td>
        <td class="border border-gray-300 px-4 py-2">${vehiculo.stock ?? 0}</td>
        <td class="border border-gray-300 px-4 py-2">${vehiculo.descuento ?? 0}%</td>
        <td class="border border-gray-300 px-4 py-2">${vehiculo.fichaTecnica ?? '-'}</td>
        <td class="border border-gray-300 px-4 py-2">
            <ul class="list-disc pl-5 text-gray-700">
                ${(vehiculo.equipamiento ?? []).map(item => `<li>${item}</li>`).join('')}
            </ul>
        </td>
        <td class="border border-gray-300 px-4 py-2">
            <div class="flex space-x-2">
                <button class="button-actualizar bg-yellow-500 text-white py-1 px-3 rounded-full font-semibold hover:bg-yellow-400" data-bastidor="${vehiculo.bastidor}">
                    Actualizar
                </button>
                <button class="button-eliminar bg-red-600 text-white py-1 px-3 rounded-full font-semibold hover:bg-red-500 ml-2" data-bastidor="${vehiculo.bastidor}">
                    Eliminar
                </button>
            </div>
        </td>
    </tr>`;
}

function cargarVehiculos() {
    const vehiculos = obtenerAutomoviles() || []; 

    contenedorTabla.innerHTML = "";

    vehiculos.forEach(vehiculo => {
        const fila = crearFila(vehiculo);
        contenedorTabla.innerHTML += fila;
    });

    document.querySelectorAll('.button-actualizar').forEach((button) => {
        button.addEventListener('click', function (this: HTMLButtonElement) {
            const bastidor = this.getAttribute('data-bastidor');
            window.location.href = `/src/paginas/formVehiculo.html?bastidor=${bastidor}`;
        });
    });

    document.querySelectorAll('.button-eliminar').forEach((button) => {
        button.addEventListener('click', function (this: HTMLButtonElement) {
            const bastidor = parseInt(this.getAttribute('data-bastidor')!);
            const confirmar = window.confirm("¿Estás seguro de que deseas eliminar este vehículo?");

            if (confirmar) {
                const eliminado = eliminarAutomovil(bastidor);
                if (eliminado) alert("Vehículo eliminado correctamente");
                cargarVehiculos();
            }
        });
    });
}

window.onload = cargarVehiculos;

const botonIngresarVehiculo = document.getElementById("ingresar-vehiculo") as HTMLButtonElement;
botonIngresarVehiculo.addEventListener("click", () => {
    window.location.href = "/src/paginas/formVehiculo.html";
});
