export declare enum EstadoTicket {
    ACTIVO = "activo",
    USADO = "usado",
    CANCELADO = "cancelado"
}
export declare class Ticket {
    id: string;
    codigo: string;
    reservaId: string;
    usuarioId: string;
    asientoId: string;
    precio: number;
    estado: EstadoTicket;
    eventoNombre: string;
    eventoFechaHora: string;
    estadioNombre: string;
    zona: string;
    numeroAsiento: string;
}
