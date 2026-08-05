import { EscenarioService } from './escenario.service';
import { CreateEscenarioDto } from './dto/create-escenario.dto';
import { UpdateEscenarioDto } from './dto/update-escenario.dto';
export declare class EscenarioController {
    private readonly escenarioService;
    constructor(escenarioService: EscenarioService);
    create(createEscenarioDto: CreateEscenarioDto): Promise<import("./entities/escenario.entity").Escenario>;
    findAll(): Promise<import("./entities/escenario.entity").Escenario[]>;
    findOne(id: string): Promise<import("./entities/escenario.entity").Escenario>;
    update(id: string, updateEscenarioDto: UpdateEscenarioDto): Promise<import("./entities/escenario.entity").Escenario>;
    remove(id: string): Promise<void>;
}
