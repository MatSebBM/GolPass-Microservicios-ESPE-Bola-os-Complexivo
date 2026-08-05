import { OnApplicationBootstrap } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ZonaConfig } from './entities/zona-config.entity';
import { UpdateZonaConfigDto } from './dto/update-zona-config.dto';
import { TipoSeccion } from '../seccion/entities/seccion.entity';
export declare class ConfigZonaService implements OnApplicationBootstrap {
    private zonaConfigRepository;
    constructor(zonaConfigRepository: Repository<ZonaConfig>);
    onApplicationBootstrap(): Promise<void>;
    findAll(): Promise<ZonaConfig[]>;
    update(tipo: TipoSeccion, dto: UpdateZonaConfigDto): Promise<ZonaConfig>;
}
