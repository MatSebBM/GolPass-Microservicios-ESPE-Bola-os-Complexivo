import { Repository } from 'typeorm';
import { Reserva } from './entities/reserva.entity';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { EventosClientService } from '../eventos-client/eventos-client.service';
import { Ticket } from '../ticket/entities/ticket.entity';
import { Pago } from '../pago/entities/pago.entity';
export interface RequesterContext {
    id: string;
    isAdmin: boolean;
}
export declare class ReservaService {
    private reservaRepository;
    private ticketRepository;
    private pagoRepository;
    private eventosClient;
    private readonly logger;
    constructor(reservaRepository: Repository<Reserva>, ticketRepository: Repository<Ticket>, pagoRepository: Repository<Pago>, eventosClient: EventosClientService);
    create(dto: CreateReservaDto): Promise<Reserva>;
    findOne(id: string): Promise<Reserva>;
    findAll(filtros: {
        eventoId?: string;
        estado?: string;
    }): Promise<Reserva[]>;
    private assertOwnerOrAdmin;
    pagar(id: string, requester: RequesterContext, metodo?: string): Promise<{
        reserva: Reserva;
        tickets: Ticket[];
    }>;
    cancelar(id: string, requester: RequesterContext): Promise<Reserva>;
    expirarPendientes(): Promise<void>;
    private liberarAsientos;
    private generarCodigoTicket;
}
