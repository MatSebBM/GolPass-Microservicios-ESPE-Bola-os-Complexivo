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
exports.EventoService = void 0;
const common_1 = require("@nestjs/common");
const evento_entity_1 = require("./entities/evento.entity");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const escenario_entity_1 = require("../escenario/entities/escenario.entity");
let EventoService = class EventoService {
    constructor(eventoRepository, escenarioRepository) {
        this.eventoRepository = eventoRepository;
        this.escenarioRepository = escenarioRepository;
    }
    async create(createEventoDto) {
        const { escenarioId, ...eventoDato } = createEventoDto;
        const escenario = await this.escenarioRepository.findOneBy({ id: escenarioId });
        if (!escenario) {
            throw new common_1.NotFoundException('Escenario not Found');
        }
        const evento = this.eventoRepository.create({ ...eventoDato, escenario });
        return this.eventoRepository.save(evento);
    }
    findAll(filtros = {}) {
        const where = {};
        if (filtros.fecha)
            where.fecha = filtros.fecha;
        if (filtros.nombre)
            where.nombre = (0, typeorm_1.ILike)(`%${filtros.nombre}%`);
        if (filtros.estadio)
            where.escenario = { nombre: (0, typeorm_1.ILike)(`%${filtros.estadio}%`) };
        return this.eventoRepository.find({
            where,
            relations: ['escenario', 'escenario.seccion'],
            order: { fecha: 'ASC' },
        });
    }
    async findOne(id) {
        const evento = await this.eventoRepository.findOne({
            where: { id },
            relations: ['escenario', 'escenario.seccion', 'escenario.seccion.fila', 'escenario.seccion.fila.asiento'],
        });
        if (!evento) {
            throw new common_1.NotFoundException(`Evento with id ${id} not found`);
        }
        return evento;
    }
    async update(id, updateEventoDto) {
        const { escenarioId, ...eventoDato } = updateEventoDto;
        const evento = await this.findOne(id);
        if (escenarioId) {
            const escenario = await this.escenarioRepository.findOneBy({ id: escenarioId });
            if (!escenario) {
                throw new common_1.NotFoundException('Escenario not Found');
            }
            evento.escenario = escenario;
        }
        Object.assign(evento, eventoDato);
        return this.eventoRepository.save(evento);
    }
    async remove(id) {
        const evento = await this.findOne(id);
        await this.eventoRepository.remove(evento);
    }
};
exports.EventoService = EventoService;
exports.EventoService = EventoService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(evento_entity_1.Evento)),
    __param(1, (0, typeorm_2.InjectRepository)(escenario_entity_1.Escenario)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository])
], EventoService);
//# sourceMappingURL=evento.service.js.map