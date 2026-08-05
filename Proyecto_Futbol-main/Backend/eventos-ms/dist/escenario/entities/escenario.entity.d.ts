import { Evento } from "../../evento/entities/evento.entity";
import { Seccion } from "../../seccion/entities/seccion.entity";
export declare class Escenario {
    id: string;
    nombre: string;
    descripcion: string;
    ubicacion: string;
    capacidad: number;
    eventos: Evento[];
    seccion: Seccion[];
}
