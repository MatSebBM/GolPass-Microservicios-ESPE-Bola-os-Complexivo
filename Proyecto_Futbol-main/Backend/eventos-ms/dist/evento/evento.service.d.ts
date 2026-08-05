import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
import { Evento } from './entities/evento.entity';
import { Repository } from 'typeorm';
import { Escenario } from "../escenario/entities/escenario.entity";
export interface FiltrosEvento {
    fecha?: string;
    nombre?: string;
    estadio?: string;
}
export declare class EventoService {
    private eventoRepository;
    private escenarioRepository;
    constructor(eventoRepository: Repository<Evento>, escenarioRepository: Repository<Escenario>);
    create(createEventoDto: CreateEventoDto): Promise<Evento>;
    findAll(filtros?: FiltrosEvento): Promise<Evento[]>;
    findOne(id: string): Promise<Evento>;
    update(id: string, updateEventoDto: UpdateEventoDto): Promise<Evento>;
    remove(id: string): Promise<void>;
}
