import { EstadoEvento } from "../entities/evento.entity";
export declare class CreateEventoDto {
    nombre: string;
    descripcion: string;
    fecha: string;
    hora: string;
    estado?: EstadoEvento;
    precioBase: number;
    imagenUrl?: string | null;
    escenarioId: string;
}
