import { Escenario } from "../../escenario/entities/escenario.entity";
export declare enum EstadoEvento {
    PROGRAMADO = "programado",
    EN_CURSO = "en_curso",
    FINALIZADO = "finalizado",
    CANCELADO = "cancelado"
}
export declare class Evento {
    id: string;
    nombre: string;
    descripcion: string;
    fecha: string;
    hora: string;
    estado: EstadoEvento;
    precioBase: number;
    imagenUrl: string | null;
    escenario: Escenario;
}
