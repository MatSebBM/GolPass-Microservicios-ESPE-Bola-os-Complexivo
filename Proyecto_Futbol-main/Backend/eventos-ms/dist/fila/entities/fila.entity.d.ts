import { Asiento } from "../../asiento/entities/asiento.entity";
import { Seccion } from "../../seccion/entities/seccion.entity";
export declare class Fila {
    id: string;
    nombre: string;
    descripcion: string;
    capacidad: number;
    seccion: Seccion;
    asiento: Asiento;
}
