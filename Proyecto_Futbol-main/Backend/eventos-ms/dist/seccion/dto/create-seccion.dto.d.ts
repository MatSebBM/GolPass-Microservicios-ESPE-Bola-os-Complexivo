import { TipoSeccion } from '../entities/seccion.entity';
export declare class CreateSeccionDto {
    nombre: string;
    descripcion?: string;
    capacidad?: number;
    tipo?: TipoSeccion;
    multiplicador?: number;
    escenarioId: string;
}
