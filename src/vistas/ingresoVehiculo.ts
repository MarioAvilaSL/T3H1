import { Automovil } from "../entidades/automovil";
import { obtenerAutomovilPorBastidor, actualizarAutomovil, insertarAutomovil } from "../controlador/automovilC"; 
import { ExtrasList } from "../controlador/extrasC";
import '../style.css'

let descuentoSeleccionado = 0;
let modoEdicion = false;
let bastidorEnEdicion: number | null = null;
const formTitle = document.querySelector('h1') as HTMLHeadingElement;
const submitButton = document.getElementById("guardar-vehiculo") as HTMLButtonElement;


function crearCheckbox(extra: any, isChecked: boolean = false): string {
    return `
        <label class="inline-flex items-center mb-4 mr-4">
            <input 
                type="checkbox" 
                class="equipamiento-checkbox h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500" 
                value="${extra.nombre}" 
                ${isChecked ? 'checked' : ''} 
            >
            <span class="ml-2 text-gray-700">${extra.nombre}</span>
        </label>
    `;
}

function cargarEquipamientos(vehiculoAEditar?: Automovil) {
    const contenedorEquipamiento = document.getElementById("contenedor-equipamiento") as HTMLElement;

    contenedorEquipamiento.innerHTML = '';

    const equipamientoExistente = vehiculoAEditar ? vehiculoAEditar.equipamiento : [];

    ExtrasList.forEach(extra => {
        const isChecked = equipamientoExistente.includes(extra.nombre);
        const checkboxHTML = crearCheckbox(extra, isChecked);
        contenedorEquipamiento.innerHTML += checkboxHTML;
    });
}

function inicializarFormulario(bastidor: number) {
    const vehiculo = obtenerAutomovilPorBastidor(bastidor);

    if (vehiculo) {
        formTitle.textContent = "Actualizar Vehículo";
        submitButton.textContent = "Guardar Cambios";

        (document.getElementById("marca") as HTMLInputElement).value = vehiculo.marca;
        (document.getElementById("modelo") as HTMLInputElement).value = vehiculo.modelo;
        (document.getElementById("precio") as HTMLInputElement).value = vehiculo.precio.toString();
        (document.getElementById("stock") as HTMLInputElement).value = vehiculo.stock.toString();
        (document.getElementById("fichaTecnica") as HTMLTextAreaElement).value = vehiculo.fichaTecnica;
        
        descuentoSeleccionado = vehiculo.descuento;
        document.querySelectorAll('.descuento-btn').forEach(btn => {
            const btnValue = parseInt(btn.getAttribute('data-value')!);
            btn.classList.remove('bg-blue-600', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
            if (btnValue === descuentoSeleccionado) {
                btn.classList.remove('bg-gray-200', 'text-gray-700');
                btn.classList.add('bg-blue-600', 'text-white');
            }
        });
        
        cargarEquipamientos(vehiculo);
    } else {
        alert("Vehículo no encontrado. Volviendo a la lista.");
        window.location.href = "/src/paginas/vehiculos.html";
    }
}

function obtenerSiguienteBastidor(): number {
    const automoviles: Automovil[] = JSON.parse(localStorage.getItem("automovilesGuardados") || "[]");
    if (automoviles.length === 0) return 1;
    const maxBastidor = Math.max(...automoviles.map((auto: Automovil) => auto.bastidor));
    return maxBastidor + 1;
}

document.querySelectorAll('.descuento-btn').forEach(button => {
    button.addEventListener('click', () => {
        descuentoSeleccionado = parseInt(button.getAttribute('data-value')!);

        document.querySelectorAll('.descuento-btn').forEach(btn => {
            btn.classList.remove('bg-blue-600', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
        });

        button.classList.remove('bg-gray-200', 'text-gray-700');
        button.classList.add('bg-blue-600', 'text-white');
    });
});


document.getElementById("form-vehiculo")!.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const marca = (document.getElementById("marca") as HTMLInputElement).value;
    const modelo = (document.getElementById("modelo") as HTMLInputElement).value;
    const precio = (document.getElementById("precio") as HTMLInputElement).value;
    const stock = (document.getElementById("stock") as HTMLInputElement).value;
    const fichaTecnica = (document.getElementById("fichaTecnica") as HTMLTextAreaElement).value;

    const precioNum = parseFloat(precio);
    const stockNum = parseInt(stock);

    if (!marca || !modelo || !fichaTecnica || precioNum <= 0 || stockNum <= 0) {
        alert("Por favor, complete todos los campos correctamente.");
        return;
    }

    const equipamientosSeleccionados: string[] = [];
    document.querySelectorAll('.equipamiento-checkbox:checked').forEach(checkbox => {
        equipamientosSeleccionados.push((checkbox as HTMLInputElement).value);
    });

    const vehiculoData: Automovil = {
        bastidor: modoEdicion && bastidorEnEdicion !== null ? bastidorEnEdicion : obtenerSiguienteBastidor(),
        marca: marca,
        modelo: modelo,
        precio: precioNum,
        stock: stockNum,
        descuento: descuentoSeleccionado,
        fichaTecnica: fichaTecnica,
        equipamiento: equipamientosSeleccionados
    };

    if (modoEdicion) {
        actualizarAutomovil(vehiculoData); 
    } else {
        insertarAutomovil(vehiculoData);
    }

    window.location.href = "/src/paginas/vehiculos.html";
});


window.onload = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const bastidor = urlParams.get('bastidor');

    if (bastidor) {
        modoEdicion = true;
        bastidorEnEdicion = parseInt(bastidor);
        inicializarFormulario(bastidorEnEdicion);
    } else {
        cargarEquipamientos();
        
        const defaultDiscountButton = document.querySelector('.descuento-btn[data-value="0"]') as HTMLButtonElement;
        if (defaultDiscountButton) {
            defaultDiscountButton.click(); 
        }
    }
};