import { Repository } from 'typeorm';
import { Ticket } from './entities/ticket.entity';
export declare class TicketService {
    private ticketRepository;
    constructor(ticketRepository: Repository<Ticket>);
    findByUsuario(usuarioId: string): Promise<Ticket[]>;
}
