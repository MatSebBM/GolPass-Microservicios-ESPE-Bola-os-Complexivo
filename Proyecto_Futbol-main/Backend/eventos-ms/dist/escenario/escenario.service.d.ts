import { CreateEscenarioDto } from './dto/create-escenario.dto';
import { UpdateEscenarioDto } from './dto/update-escenario.dto';
import { Escenario } from './entities/escenario.entity';
import { Repository } from 'typeorm';
export declare class EscenarioService {
    private escenarioRepository;
    constructor(escenarioRepository: Repository<Escenario>);
    create(createEscenarioDto: CreateEscenarioDto): Promise<Escenario>;
    findAll(): Promise<Escenario[]>;
    findOne(id: string): Promise<Escenario>;
    update(id: string, updateEscenarioDto: UpdateEscenarioDto): Promise<Escenario>;
    remove(id: string): Promise<void>;
}
