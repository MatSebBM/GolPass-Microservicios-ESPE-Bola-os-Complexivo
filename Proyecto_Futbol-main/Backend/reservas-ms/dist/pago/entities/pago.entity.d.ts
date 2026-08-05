export declare enum EstadoPago {
    APROBADO = "aprobado",
    RECHAZADO = "rechazado",
    PENDIENTE = "pendiente"
}
export declare class Pago {
    id: string;
    reservaId: string;
    metodo: string;
    monto: number;
    estado: EstadoPago;
    fechaPago: Date;
}
