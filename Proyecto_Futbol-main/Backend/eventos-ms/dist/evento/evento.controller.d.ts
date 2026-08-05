import { EventoService } from './evento.service';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
export declare class EventoController {
    private readonly eventoService;
    constructor(eventoService: EventoService);
    create(createEventoDto: CreateEventoDto): Promise<import("./entities/evento.entity").Evento>;
    findAll(fecha?: string, nombre?: string, estadio?: string): Promise<import("./entities/evento.entity").Evento[]>;
    findOne(id: string): Promise<import("./entities/evento.entity").Evento>;
    update(id: string, updateEventoDto: UpdateEventoDto): Promise<import("./entities/evento.entity").Evento>;
    remove(id: string): Promise<void>;
}
