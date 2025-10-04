export class Concesionaria {
    NIF: string;
    nombre: string;
    direccion: string;

    constructor(
        nif: string, 
        nombre: string, 
        direccion: string
    
    ) {

        this.NIF = nif;
        this.nombre = nombre;
        this.direccion = direccion;
    }
}