import { FilaService } from './fila.service';
import { CreateFilaDto } from './dto/create-fila.dto';
import { UpdateFilaDto } from './dto/update-fila.dto';
export declare class FilaController {
    private readonly filaService;
    constructor(filaService: FilaService);
    create(createFilaDto: CreateFilaDto): Promise<import("./entities/fila.entity").Fila>;
    findAll(): Promise<import("./entities/fila.entity").Fila[]>;
    findOne(id: string): Promise<import("./entities/fila.entity").Fila>;
    update(id: string, updateFilaDto: UpdateFilaDto): Promise<import("./entities/fila.entity").Fila>;
    remove(id: string): Promise<void>;
}
