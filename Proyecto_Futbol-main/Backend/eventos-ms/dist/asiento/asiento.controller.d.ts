import { AsientoService } from './asiento.service';
import { CreateAsientoDto } from './dto/create-asiento.dto';
import { UpdateAsientoDto } from './dto/update-asiento.dto';
export declare class AsientoController {
    private readonly asientoService;
    constructor(asientoService: AsientoService);
    create(createAsientoDto: CreateAsientoDto): Promise<import("./entities/asiento.entity").Asiento>;
    findAll(): Promise<import("./entities/asiento.entity").Asiento[]>;
    findOne(id: string): Promise<import("./entities/asiento.entity").Asiento>;
    update(id: string, updateAsientoDto: UpdateAsientoDto): Promise<import("./entities/asiento.entity").Asiento>;
    remove(id: string): Promise<void>;
}
