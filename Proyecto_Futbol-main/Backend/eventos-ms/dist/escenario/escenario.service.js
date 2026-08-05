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
exports.EscenarioService = void 0;
const common_1 = require("@nestjs/common");
const escenario_entity_1 = require("./entities/escenario.entity");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const common_2 = require("@nestjs/common");
let EscenarioService = class EscenarioService {
    constructor(escenarioRepository) {
        this.escenarioRepository = escenarioRepository;
    }
    async create(createEscenarioDto) {
        const escenario = this.escenarioRepository.create(createEscenarioDto);
        return this.escenarioRepository.save(escenario);
    }
    async findAll() {
        return this.escenarioRepository.find();
    }
    async findOne(id) {
        const escenario = await this.escenarioRepository.findOne({
            where: { id },
            relations: ['seccion', 'seccion.fila', 'seccion.fila.asiento'],
        });
        if (!escenario) {
            throw new common_2.NotFoundException(`Escenario with id ${id} not found`);
        }
        return escenario;
    }
    async update(id, updateEscenarioDto) {
        const escenario = await this.findOne(id);
        Object.assign(escenario, updateEscenarioDto);
        return this.escenarioRepository.save(escenario);
    }
    async remove(id) {
        const escenario = await this.findOne(id);
        await this.escenarioRepository.remove(escenario);
    }
};
exports.EscenarioService = EscenarioService;
exports.EscenarioService = EscenarioService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(escenario_entity_1.Escenario)),
    __metadata("design:paramtypes", [typeorm_1.Repository])
], EscenarioService);
//# sourceMappingURL=escenario.service.js.map