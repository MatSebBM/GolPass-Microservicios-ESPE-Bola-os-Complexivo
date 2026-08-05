import { Repository } from 'typeorm';
import { Asiento } from './entities/asiento.entity';
import { Fila } from "../fila/entities/fila.entity";
import { CreateAsientoDto } from './dto/create-asiento.dto';
import { UpdateAsientoDto } from './dto/update-asiento.dto';
export declare class AsientoService {
    private asientoRepository;
    private filaRepository;
    constructor(asientoRepository: Repository<Asiento>, filaRepository: Repository<Fila>);
    create(createAsientoDto: CreateAsientoDto): Promise<Asiento>;
    findAll(): Promise<Asiento[]>;
    findOne(id: string): Promise<Asiento>;
    update(id: string, updateAsientoDto: UpdateAsientoDto): Promise<Asiento>;
    remove(id: string): Promise<void>;
}
