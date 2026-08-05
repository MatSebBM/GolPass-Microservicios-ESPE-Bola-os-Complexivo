import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
export interface AsientoDetalle {
    asientoId: string;
    numeroAsiento: string;
    filaNombre: string;
    zona: string;
    multiplicador: number;
    estado: string;
}
export interface EventoDetalle {
    id: string;
    nombre: string;
    fecha: string;
    hora: string;
    precioBase: number;
    estadioNombre: string;
}
export declare class EventosClientService {
    private readonly httpService;
    private readonly configService;
    private readonly baseUrl;
    constructor(httpService: HttpService, configService: ConfigService);
    listEventos(): Promise<any[]>;
    getEvento(eventoId: string): Promise<any>;
    patchAsientoEstado(asientoId: string, estado: string): Promise<void>;
    evertoADetalle(evento: any): EventoDetalle;
    buscarAsientos(evento: any, asientoIds: string[]): AsientoDetalle[];
}
