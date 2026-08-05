import { EstadoAsiento, TipoAsiento } from '../entities/asiento.entity';
export declare class CreateAsientoDto {
    numero: string;
    tipo?: TipoAsiento;
    estado?: EstadoAsiento;
    filaId: string;
}
