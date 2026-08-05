import { OnApplicationBootstrap } from '@nestjs/common';
import { Repository } from 'typeorm';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { Reserva } from '../reserva/entities/reserva.entity';
import { Ticket } from '../ticket/entities/ticket.entity';
import { EventosClientService } from '../eventos-client/eventos-client.service';
export declare class SeedService implements OnApplicationBootstrap {
    private reservaRepository;
    private ticketRepository;
    private eventosClient;
    private httpService;
    private configService;
    private readonly logger;
    constructor(reservaRepository: Repository<Reserva>, ticketRepository: Repository<Ticket>, eventosClient: EventosClientService, httpService: HttpService, configService: ConfigService);
    onApplicationBootstrap(): Promise<void>;
    private listarAsientosDisponibles;
    private loginDemoUsuarios;
}
