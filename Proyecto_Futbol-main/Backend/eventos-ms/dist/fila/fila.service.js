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
exports.FilaService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const fila_entity_1 = require("./entities/fila.entity");
const seccion_entity_1 = require("../seccion/entities/seccion.entity");
let FilaService = class FilaService {
    constructor(filaRepository, seccionRepository) {
        this.filaRepository = filaRepository;
        this.seccionRepository = seccionRepository;
    }
    async create(createFilaDto) {
        const { seccionId, ...datos } = createFilaDto;
        const seccion = await this.seccionRepository.findOneBy({ id: seccionId });
        if (!seccion)
            throw new common_1.NotFoundException('Seccion not found');
        const fila = this.filaRepository.create({ ...datos, seccion });
        return this.filaRepository.save(fila);
    }
    findAll() {
        return this.filaRepository.find({ relations: ['seccion'] });
    }
    async findOne(id) {
        const fila = await this.filaRepository.findOne({ where: { id }, relations: ['seccion'] });
        if (!fila)
            throw new common_1.NotFoundException('Fila not found');
        return fila;
    }
    async update(id, updateFilaDto) {
        const fila = await this.findOne(id);
        Object.assign(fila, updateFilaDto);
        return this.filaRepository.save(fila);
    }
    async remove(id) {
        const fila = await this.findOne(id);
        await this.filaRepository.remove(fila);
    }
};
exports.FilaService = FilaService;
exports.FilaService = FilaService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(fila_entity_1.Fila)),
    __param(1, (0, typeorm_1.InjectRepository)(seccion_entity_1.Seccion)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], FilaService);
//# sourceMappingURL=fila.service.js.map