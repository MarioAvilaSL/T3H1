export class Venta {
    ID_Venta: number;
    fechaVenta: Date;
    fechaEntrega: Date;
    tipoVendedor: string;
    vendedor: string;
    automovilBastidor: number;
    ID_Extras?: number[];
    tipoPago: string;
    precioFinal: number;
    matricula: string;
    solicitud: boolean;

    constructor(
        id_Venta: number, 
        fecha_venta: Date, 
        fecha_entrega: Date, 
        tipo_vendedor: string, 
        vendedor: string, 
        automovil_Bastidor: number, 
        id_extras: number[], 
        tipo_pago: string, 
        precio_Final: number, 
        matricula: string, 
        solicitud: boolean
    
    ) {


        this.ID_Venta = id_Venta;
        this.fechaVenta = fecha_venta;
        this.fechaEntrega = fecha_entrega
        this.tipoVendedor = tipo_vendedor;
        this.vendedor = vendedor;
        this.automovilBastidor = automovil_Bastidor;
        this.ID_Extras = id_extras;
        this.tipoPago = tipo_pago;
        this.precioFinal = precio_Final;
        this.matricula = matricula;
        this.solicitud = solicitud
    }
}