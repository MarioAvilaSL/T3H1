import { Venta } from "../entidades/venta";
import { Automovil } from "../entidades/automovil";
import { insertarVenta, actualizarVenta, calcularPrecioFinal, obtenerVentaPorID } from "../controlador/ventaC"; 
import { obtenerExtras } from "../controlador/extrasC";
import { obtenerAutomovilPorBastidor } from "../controlador/automovilC";
import { obtenerVendedor } from "../controlador/vendedorC"; 
import { obtenerConcesionaria } from "../controlador/concesionariaC"; 
import '../style.css'

let tipoVendedorSeleccionado: string = "Concesionaria";
let modoEdicion = false;
let idVentaEnEdicion: number | null = null;
let automovilBastidor: number | null = null;
const formTitle = document.querySelector('h1') as HTMLHeadingElement;
const submitButton = document.getElementById("realizar-compra") as HTMLButtonElement;
const vendedorSelect = document.getElementById("vendedor-select") as HTMLSelectElement;
const precioFinalInput = document.getElementById("precio-final") as HTMLInputElement;
const cancelButton = document.getElementById("cancelar-btn") as HTMLButtonElement;


function crearCheckbox(extra: any, isChecked: boolean = false): string {
    return `
        <label class="inline-flex items-center mb-4 mr-4">
            <input 
                type="checkbox" 
                class="equipamiento-extra-checkbox h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500" 
                value="${extra.ID}"
                ${isChecked ? 'checked' : ''} 
            >
            <span class="ml-2 text-gray-700">${extra.nombre} (+${extra.precio}€)</span>
        </label>
    `;
}

function actualizarPrecioFinal(): void {
    if (automovilBastidor === null) return;

    const extrasSeleccionadosIDs: number[] = [];
    document.querySelectorAll<HTMLInputElement>('.equipamiento-extra-checkbox:checked').forEach(checkbox => {
        extrasSeleccionadosIDs.push(parseInt(checkbox.value));
    });

    const nuevoPrecio = calcularPrecioFinal(automovilBastidor, extrasSeleccionadosIDs);
    
    precioFinalInput.value = nuevoPrecio.toFixed(2); 
}


function cargarEquipamientos(vehiculo: Automovil, ventaAEditar?: Venta) {
    const contenedorEquipamiento = document.getElementById("contenedor-equipamiento") as HTMLElement;
    contenedorEquipamiento.innerHTML = '';

    const equipamientoBase = vehiculo.equipamiento;
    const todosLosExtras = obtenerExtras();

    const extrasDisponiblesParaVenta = todosLosExtras.filter(extra => {
        return !equipamientoBase.includes(extra.nombre);
    });

    const extrasSeleccionadosVenta = ventaAEditar ? ventaAEditar.ID_Extras || [] : [];

    extrasDisponiblesParaVenta.forEach(extra => {
        const isChecked = extrasSeleccionadosVenta.includes(extra.ID); 
        const checkboxHTML = crearCheckbox(extra, isChecked);
        contenedorEquipamiento.innerHTML += checkboxHTML;
    });

    document.querySelectorAll('.equipamiento-extra-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', actualizarPrecioFinal);
    });

    actualizarPrecioFinal();
}

function cargarVendedorSelect() {
    vendedorSelect.innerHTML = '';
    vendedorSelect.disabled = false;

    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = `Seleccione un ${tipoVendedorSeleccionado === 'Concesionaria' ? 'Vendedor' : 'Servicio Oficial'}`;
    defaultOption.disabled = true;
    defaultOption.selected = true;
    vendedorSelect.appendChild(defaultOption);

    if (tipoVendedorSeleccionado === 'Concesionaria') {
        const vendedores = obtenerVendedor();
        vendedores.forEach(vendedor => {
            const option = document.createElement('option');
            option.value = vendedor.cedula;
            option.textContent = `${vendedor.nombre} ${vendedor.apellido}`;
            vendedorSelect.appendChild(option);
        });
    } else if (tipoVendedorSeleccionado === 'Servicio Oficial') {
        const concesionarias = obtenerConcesionaria();
        concesionarias.forEach(concesionaria => {
            const option = document.createElement('option');
            option.value = concesionaria.NIF;
            option.textContent = concesionaria.nombre;
            vendedorSelect.appendChild(option);
        });
    }
}

function obtenerSiguienteID(): number {
    const ventas: Venta[] = JSON.parse(localStorage.getItem("ventasGuardadas") || "[]");
    if (ventas.length === 0) return 1;
    const maxID = Math.max(...ventas.map((venta: Venta) => venta.ID_Venta));
    return maxID + 1;
}

function inicializarDatos(bastidor: number, idVenta?: number) {
    const vehiculo = obtenerAutomovilPorBastidor(bastidor);
    if (!vehiculo) {
        alert("El vehículo a vender no fue encontrado.");
        window.history.back();
        return;
    }

    const fchCompraInput = (document.getElementById("fch-compra") as HTMLInputElement);
    const fchEntregaInput = (document.getElementById("fch-entrega") as HTMLInputElement);
    const marcaInput = (document.getElementById("marca") as HTMLInputElement);
    const modeloInput = (document.getElementById("modelo") as HTMLInputElement);
    const tipoPagoSelect = (document.getElementById("tipo-pago-select") as HTMLSelectElement);
    const matriculaInput = (document.getElementById("matricula") as HTMLInputElement);
    
    precioFinalInput.readOnly = true; 
    precioFinalInput.classList.add('bg-gray-200'); 

    if (idVenta) {
        modoEdicion = true;
        idVentaEnEdicion = idVenta;
        const venta = obtenerVentaPorID(idVenta);

        if (!venta) {
            alert("Venta no encontrada para edición.");
            window.history.back();
            return;
        }
        
        formTitle.textContent = "Actualizar Venta";
        submitButton.textContent = "Actualizar";

        marcaInput.value = vehiculo.marca;
        modeloInput.value = vehiculo.modelo;
        fchCompraInput.value = new Date(venta.fechaVenta).toISOString().split('T')[0];
        fchEntregaInput.value = new Date(venta.fechaEntrega).toISOString().split('T')[0];
        matriculaInput.value = venta.matricula;
        tipoPagoSelect.value = venta.tipoPago;

        tipoVendedorSeleccionado = venta.tipoVendedor;
        document.querySelector(`.tipo-vendedor-btn[data-value="${venta.tipoVendedor}"]`)?.classList.add('bg-blue-600', 'text-white');
        
        cargarVendedorSelect(); 
        setTimeout(() => {
             vendedorSelect.value = venta.vendedor;
        }, 100);

        cargarEquipamientos(vehiculo, venta); 
        
        marcaInput.readOnly = true; modeloInput.readOnly = true;
        fchCompraInput.disabled = true; fchEntregaInput.disabled = true; 
        matriculaInput.readOnly = true; 
        tipoPagoSelect.disabled = true;
        vendedorSelect.disabled = true;
        document.querySelectorAll('.tipo-vendedor-btn').forEach(btn => (btn as HTMLButtonElement).disabled = true);
        
        [marcaInput, modeloInput, fchCompraInput, fchEntregaInput, matriculaInput, precioFinalInput, tipoPagoSelect, vendedorSelect].forEach(el => el.classList.add('bg-gray-200'));

        return; 
    }
    
    
    marcaInput.value = vehiculo.marca;
    modeloInput.value = vehiculo.modelo;
    marcaInput.readOnly = true; modeloInput.readOnly = true;

    const hoy = new Date();
    const unMesDespues = new Date(hoy);
    unMesDespues.setMonth(hoy.getMonth() + 1);
    fchCompraInput.value = hoy.toISOString().split('T')[0]; 
    fchEntregaInput.value = unMesDespues.toISOString().split('T')[0]; 
    
    fchCompraInput.disabled = true; fchEntregaInput.disabled = true;
    fchCompraInput.classList.add('bg-gray-200'); fchEntregaInput.classList.add('bg-gray-200');

    cargarEquipamientos(vehiculo); 
    tipoPagoSelect.value = 'Efectivo'; 
}

document.querySelectorAll('.tipo-vendedor-btn').forEach(button => {
    button.addEventListener('click', function (this: HTMLButtonElement) {
        if(modoEdicion) return; 

        tipoVendedorSeleccionado = this.getAttribute('data-value')!;

        document.querySelectorAll('.tipo-vendedor-btn').forEach(btn => {
            btn.classList.remove('bg-blue-600', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
        });
        this.classList.remove('bg-gray-200', 'text-gray-700');
        this.classList.add('bg-blue-600', 'text-white');

        cargarVendedorSelect();
    });
});

document.getElementById("form-venta")!.addEventListener("submit", function (event) {
    event.preventDefault();
    
    const extrasSeleccionados: number[] = [];
    document.querySelectorAll<HTMLInputElement>('.equipamiento-extra-checkbox:checked').forEach(checkbox => {
        extrasSeleccionados.push(parseInt(checkbox.value));
    });

    if (modoEdicion && idVentaEnEdicion !== null) {
        const ventaExistente = obtenerVentaPorID(idVentaEnEdicion);

        if (!ventaExistente) {
             alert("Error: Venta no encontrada para actualización.");
             return;
        }

        const nuevoPrecioFinal = calcularPrecioFinal(ventaExistente.automovilBastidor, extrasSeleccionados);
        
        const ventaActualizada: Venta = {
            ...ventaExistente, 
            ID_Extras: extrasSeleccionados, 
            precioFinal: nuevoPrecioFinal 
        };

        actualizarVenta(ventaActualizada); 
        alert("Actualizacion de venta aplicada correctamente");

    } else {
        
        const fechaVentaStr = (document.getElementById("fch-compra") as HTMLInputElement).value;
        const fechaEntregaStr = (document.getElementById("fch-entrega") as HTMLInputElement).value;
        const vendedorID = vendedorSelect.value;
        const tipoPago = (document.getElementById("tipo-pago-select") as HTMLSelectElement).value;
        const precioFinal = precioFinalInput.value; 
        const matricula = (document.getElementById("matricula") as HTMLInputElement).value;

        if (!fechaVentaStr || !fechaEntregaStr || !vendedorID || !tipoPago || !matricula || parseFloat(precioFinal) <= 0 || automovilBastidor === null) {
            alert("Por favor, complete todos los campos requeridos y seleccione un vendedor/concesionaria.");
            return;
        }

        const solicitud = fechaVentaStr !== fechaEntregaStr;

        const ventaData: Venta = {
            ID_Venta: obtenerSiguienteID(),
            fechaVenta: new Date(fechaVentaStr),
            fechaEntrega: new Date(fechaEntregaStr),
            tipoVendedor: tipoVendedorSeleccionado,
            vendedor: vendedorID,
            automovilBastidor: automovilBastidor,
            ID_Extras: extrasSeleccionados,
            tipoPago: tipoPago,
            precioFinal: parseFloat(precioFinal),
            matricula: matricula,
            solicitud: solicitud
        };

        insertarVenta(ventaData);
        alert("Venta registrada correctamente");
    }

    window.location.href = "/src/paginas/ventas.html";
});

if (cancelButton) {
    cancelButton.addEventListener('click', function() {
        window.location.href = "/src/paginas/ventas.html";
    });
}

window.onload = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const bastidorParam = urlParams.get('bastidor');
    const idVentaParam = urlParams.get('idVenta'); 

    if (bastidorParam) {
        automovilBastidor = parseInt(bastidorParam);
        
        inicializarDatos(automovilBastidor, idVentaParam ? parseInt(idVentaParam) : undefined);

        if (!idVentaParam) {
            const defaultButton = document.querySelector('.tipo-vendedor-btn[data-value="Concesionaria"]') as HTMLButtonElement;
            if (defaultButton) {
                defaultButton.dispatchEvent(new Event('click'));
            }
        }
    } else {
        alert("Error: No se especificó el vehículo a vender (Bastidor).");
        window.history.back();
    }
};