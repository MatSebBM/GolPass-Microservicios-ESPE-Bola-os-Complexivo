import { Repository } from 'typeorm';
import { Fila } from './entities/fila.entity';
import { Seccion } from "../seccion/entities/seccion.entity";
import { CreateFilaDto } from './dto/create-fila.dto';
import { UpdateFilaDto } from './dto/update-fila.dto';
export declare class FilaService {
    private filaRepository;
    private seccionRepository;
    constructor(filaRepository: Repository<Fila>, seccionRepository: Repository<Seccion>);
    create(createFilaDto: CreateFilaDto): Promise<Fila>;
    findAll(): Promise<Fila[]>;
    findOne(id: string): Promise<Fila>;
    update(id: string, updateFilaDto: UpdateFilaDto): Promise<Fila>;
    remove(id: string): Promise<void>;
}
