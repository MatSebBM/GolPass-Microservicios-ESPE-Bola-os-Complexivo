import { Repository } from 'typeorm';
import { Seccion } from './entities/seccion.entity';
import { Escenario } from "../escenario/entities/escenario.entity";
import { CreateSeccionDto } from './dto/create-seccion.dto';
import { UpdateSeccionDto } from './dto/update-seccion.dto';
export declare class SeccionService {
    private seccionRepository;
    private escenarioRepository;
    constructor(seccionRepository: Repository<Seccion>, escenarioRepository: Repository<Escenario>);
    create(createSeccionDto: CreateSeccionDto): Promise<Seccion>;
    findAll(): Promise<Seccion[]>;
    findOne(id: string): Promise<Seccion>;
    update(id: string, updateSeccionDto: UpdateSeccionDto): Promise<Seccion>;
    remove(id: string): Promise<void>;
}
