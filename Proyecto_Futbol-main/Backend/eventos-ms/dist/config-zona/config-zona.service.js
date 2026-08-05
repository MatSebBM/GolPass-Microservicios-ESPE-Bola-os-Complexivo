"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigZonaService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const zona_config_entity_1 = require("./entities/zona-config.entity");
const seccion_entity_1 = require("../seccion/entities/seccion.entity");
const DEFAULT_ZONAS = {
    [seccion_entity_1.TipoSeccion.PALCO]: { nombre: 'Palcos', multiplicador: 2.5 },
    [seccion_entity_1.TipoSeccion.TRIBUNA]: { nombre: 'Tribunas', multiplicador: 1.5 },
    [seccion_entity_1.TipoSeccion.PREFERENCIA]: { nombre: 'Preferencia', multiplicador: 1.2 },
    [seccion_entity_1.TipoSeccion.GENERAL]: { nombre: 'General', multiplicador: 1.0 },
};
let ConfigZonaService = class ConfigZonaService {
    constructor(zonaConfigRepository) {
        this.zonaConfigRepository = zonaConfigRepository;
    }
    async onApplicationBootstrap() {
        const count = await this.zonaConfigRepository.count();
        if (count > 0)
            return;
        for (const tipo of Object.values(seccion_entity_1.TipoSeccion)) {
            const defaults = DEFAULT_ZONAS[tipo];
            await this.zonaConfigRepository.save(this.zonaConfigRepository.create({ tipo, ...defaults }));
        }
    }
    findAll() {
        return this.zonaConfigRepository.find();
    }
    async update(tipo, dto) {
        const zona = await this.zonaConfigRepository.findOneBy({ tipo });
        if (!zona) {
            throw new common_1.NotFoundException(`Zona ${tipo} not found`);
        }
        Object.assign(zona, dto);
        return this.zonaConfigRepository.save(zona);
    }
};
exports.ConfigZonaService = ConfigZonaService;
exports.ConfigZonaService = ConfigZonaService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(zona_config_entity_1.ZonaConfig)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ConfigZonaService);
//# sourceMappingURL=config-zona.service.js.map