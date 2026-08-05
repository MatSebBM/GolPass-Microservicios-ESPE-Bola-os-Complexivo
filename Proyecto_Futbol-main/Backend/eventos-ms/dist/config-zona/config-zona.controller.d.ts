import { ConfigZonaService } from './config-zona.service';
import { UpdateZonaConfigDto } from './dto/update-zona-config.dto';
import { TipoSeccion } from '../seccion/entities/seccion.entity';
export declare class ConfigZonaController {
    private readonly configZonaService;
    constructor(configZonaService: ConfigZonaService);
    findAll(): Promise<import("./entities/zona-config.entity").ZonaConfig[]>;
    update(tipo: TipoSeccion, dto: UpdateZonaConfigDto): Promise<import("./entities/zona-config.entity").ZonaConfig>;
}
