export declare enum EstadoReserva {
    PENDIENTE = "pendiente",
    CONFIRMADA = "confirmada",
    CANCELADA = "cancelada",
    EXPIRADA = "expirada"
}
export interface DetalleAsientoReserva {
    asientoId: string;
    numeroAsiento: string;
    filaNombre: string;
    zona: string;
    precio: number;
}
export declare class Reserva {
    id: string;
    usuarioId: string;
    eventoId: string;
    eventoNombre: string;
    eventoFechaHora: string;
    estadioNombre: string;
    estado: EstadoReserva;
    fechaReserva: Date;
    expiraEn: Date | null;
    montoTotal: number;
    detalleAsientos: DetalleAsientoReserva[];
}
