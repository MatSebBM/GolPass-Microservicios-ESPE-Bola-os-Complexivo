import { TicketService } from './ticket.service';
import { AuthUser } from '../auth/jwt.guard';
export declare class TicketController {
    private readonly ticketService;
    constructor(ticketService: TicketService);
    findByUsuario(usuarioId: string, req: {
        user: AuthUser;
    }): Promise<import("./entities/ticket.entity").Ticket[]>;
}
