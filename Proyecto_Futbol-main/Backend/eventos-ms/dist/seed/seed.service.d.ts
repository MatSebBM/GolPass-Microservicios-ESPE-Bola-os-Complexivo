import { OnApplicationBootstrap } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Evento } from '../evento/entities/evento.entity';
import { Escenario } from '../escenario/entities/escenario.entity';
import { Seccion } from '../seccion/entities/seccion.entity';
import { Fila } from '../fila/entities/fila.entity';
import { Asiento } from '../asiento/entities/asiento.entity';
export declare class SeedService implements OnApplicationBootstrap {
    private eventoRepository;
    private escenarioRepository;
    private seccionRepository;
    private filaRepository;
    private asientoRepository;
    private readonly logger;
    constructor(eventoRepository: Repository<Evento>, escenarioRepository: Repository<Escenario>, seccionRepository: Repository<Seccion>, filaRepository: Repository<Fila>, asientoRepository: Repository<Asiento>);
    onApplicationBootstrap(): Promise<void>;
}
