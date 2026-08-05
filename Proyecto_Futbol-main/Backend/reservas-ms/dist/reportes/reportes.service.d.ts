import { Repository } from 'typeorm';
import { Reserva } from '../reserva/entities/reserva.entity';
import { Ticket } from '../ticket/entities/ticket.entity';
import { EventosClientService } from '../eventos-client/eventos-client.service';
export interface FiltrosReporteGeneral {
    fechaInicio?: string;
    fechaFin?: string;
    eventoId?: string;
    estado?: string;
}
export declare class ReportesService {
    private reservaRepository;
    private ticketRepository;
    private eventosClient;
    private readonly logger;
    constructor(reservaRepository: Repository<Reserva>, ticketRepository: Repository<Ticket>, eventosClient: EventosClientService);
    generarReporteIndividual(usuarioId: string): Promise<PDFKit.PDFDocument>;
    generarReporteGeneral(filtros: FiltrosReporteGeneral): Promise<PDFKit.PDFDocument>;
}
