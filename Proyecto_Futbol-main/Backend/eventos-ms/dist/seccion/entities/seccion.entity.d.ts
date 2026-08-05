import { Escenario } from "../../escenario/entities/escenario.entity";
import { Fila } from "../../fila/entities/fila.entity";
export declare enum TipoSeccion {
    PALCO = "palcos",
    TRIBUNA = "tribunas",
    PREFERENCIA = "preferencia",
    GENERAL = "general"
}
export declare class Seccion {
    id: string;
    nombre: string;
    descripcion: string;
    capacidad: number;
    tipo: TipoSeccion;
    multiplicador: number;
    escenario: Escenario;
    fila: Fila;
}
