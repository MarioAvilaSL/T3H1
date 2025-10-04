export class Automovil {
    bastidor: number;
    marca: string;
    modelo: string;
    precio: number;
    descuento: number;
    fichaTecnica: string;
    equipamiento: string[];
    stock: number;
    


    constructor(
        bastidor: number, 
        marca: string, 
        modelo: string, 
        precio: number, 
        descuento: number, 
        fichaTecnica: string, 
        equipamiento: string[], 
        stock: number
    ) {


        this.bastidor = bastidor;
        this.marca = marca;
        this.modelo = modelo;
        this.precio = precio;
        this.descuento = descuento;
        this.fichaTecnica = fichaTecnica;
        this.equipamiento = equipamiento;
        this.stock = stock;
    }
}