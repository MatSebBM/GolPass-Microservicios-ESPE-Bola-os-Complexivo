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
exports.SeccionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const seccion_entity_1 = require("./entities/seccion.entity");
const escenario_entity_1 = require("../escenario/entities/escenario.entity");
let SeccionService = class SeccionService {
    constructor(seccionRepository, escenarioRepository) {
        this.seccionRepository = seccionRepository;
        this.escenarioRepository = escenarioRepository;
    }
    async create(createSeccionDto) {
        const { escenarioId, ...datos } = createSeccionDto;
        const escenario = await this.escenarioRepository.findOneBy({ id: escenarioId });
        if (!escenario)
            throw new common_1.NotFoundException('Escenario not found');
        const seccion = this.seccionRepository.create({ ...datos, escenario });
        return this.seccionRepository.save(seccion);
    }
    findAll() {
        return this.seccionRepository.find({ relations: ['escenario'] });
    }
    async findOne(id) {
        const seccion = await this.seccionRepository.findOne({ where: { id }, relations: ['escenario'] });
        if (!seccion)
            throw new common_1.NotFoundException('Seccion not found');
        return seccion;
    }
    async update(id, updateSeccionDto) {
        const seccion = await this.findOne(id);
        Object.assign(seccion, updateSeccionDto);
        return this.seccionRepository.save(seccion);
    }
    async remove(id) {
        const seccion = await this.findOne(id);
        await this.seccionRepository.remove(seccion);
    }
};
exports.SeccionService = SeccionService;
exports.SeccionService = SeccionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(seccion_entity_1.Seccion)),
    __param(1, (0, typeorm_1.InjectRepository)(escenario_entity_1.Escenario)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], SeccionService);
//# sourceMappingURL=seccion.service.js.map