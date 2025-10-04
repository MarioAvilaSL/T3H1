import './style.css'
import { obtenerAutomoviles } from "./controlador/automovilC";
import { Automovil } from "./entidades/automovil";

const contenedorVehiculos = document.getElementById("vehiculo-cards") as HTMLElement;

function crearCard(vehiculo: Automovil): string {
    const stockMensaje = vehiculo.stock === 0 ? "Solo bajo pedido" : `Stock: ${vehiculo.stock}`;
    const descuentoMensaje = vehiculo.descuento === 0 ? "Sin descuento" : `Descuento: ${vehiculo.descuento}%`;
    const stockColor = vehiculo.stock === 0 ? "text-gray-500" : vehiculo.stock <= 5 ? "text-red-600" : "text-green-600";

    const equipamientoList = Array.isArray(vehiculo.equipamiento) ? vehiculo.equipamiento : [];

    return `
    <div class="bg-white p-6 rounded-lg shadow-lg transform transition-all hover:scale-105 hover:shadow-xl">
        <h3 class="text-3xl font-semibold text-center text-black mb-4">${vehiculo.marca} ${vehiculo.modelo}</h3>
        
        <div class="text-sm mb-2">
            <p class="font-medium text-indigo-600">Precio: ${vehiculo.precio}</p>
            <p class="${stockColor} font-medium">${stockMensaje}</p>
            <p class="font-medium text-yellow-600">${descuentoMensaje}</p>
        </div>

        <div class="text-sm mb-4">
            <p class="font-medium text-gray-800">Ficha Técnica:</p>
            <p class="text-gray-700 italic">${vehiculo.fichaTecnica || "No disponible"}</p>
        </div>

        <div class="text-sm mb-4">
            <p class="font-medium text-gray-800">Equipamiento:</p>
            <ul class="list-disc pl-5 mt-2 text-gray-700">
                ${equipamientoList.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>

        <div class="flex justify-center mt-4">
            <button class="button-comprar bg-blue-600 text-white py-2 px-4 rounded-full font-semibold transform transition-all hover:scale-110 hover:bg-blue-500" data-venta="${vehiculo.bastidor}">
                Comprar
            </button>
        </div>
    </div>`;
}

function cargarVehiculos() {
    const vehiculos = obtenerAutomoviles() || []; 

    contenedorVehiculos.innerHTML = "";

    vehiculos.forEach(vehiculo => {
        const card = crearCard(vehiculo);
        contenedorVehiculos.innerHTML += card;
    });

    document.querySelectorAll('.button-comprar').forEach((button) => {
        button.addEventListener('click', function (this: HTMLButtonElement) {
            const bastidor = this.getAttribute('data-venta');
            if (bastidor) {
                window.location.href = `/src/paginas/formVenta.html?bastidor=${bastidor}`;
            }
        });
    });
}

window.onload = cargarVehiculos;
