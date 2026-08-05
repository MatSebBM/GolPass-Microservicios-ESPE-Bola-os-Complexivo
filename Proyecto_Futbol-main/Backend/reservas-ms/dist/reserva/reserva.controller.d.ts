import { ReservaService } from './reserva.service';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { AuthUser } from '../auth/jwt.guard';
export declare class ReservaController {
    private readonly reservaService;
    constructor(reservaService: ReservaService);
    create(createReservaDto: CreateReservaDto, req: {
        user: AuthUser;
    }): Promise<import("./entities/reserva.entity").Reserva>;
    findAll(eventoId?: string, estado?: string): Promise<import("./entities/reserva.entity").Reserva[]>;
    findOne(id: string, req: {
        user: AuthUser;
    }): Promise<import("./entities/reserva.entity").Reserva>;
    pagar(id: string, metodo: string | undefined, req: {
        user: AuthUser;
    }): Promise<{
        reserva: import("./entities/reserva.entity").Reserva;
        tickets: import("../ticket/entities/ticket.entity").Ticket[];
    }>;
    cancelar(id: string, req: {
        user: AuthUser;
    }): Promise<import("./entities/reserva.entity").Reserva>;
}
