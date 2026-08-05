import { Fila } from "../../fila/entities/fila.entity";
export declare enum EstadoAsiento {
    DISPONIBLE = "disponible",
    RESERVADO = "reservado",
    VENDIDO = "vendido"
}
export declare enum TipoAsiento {
    NORMAL = "normal",
    PREFERENCIAL = "preferencial"
}
export declare class Asiento {
    id: string;
    numero: string;
    tipo: TipoAsiento;
    estado: EstadoAsiento;
    fila: Fila;
}
