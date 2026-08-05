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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Evento = exports.EstadoEvento = void 0;
const escenario_entity_1 = require("../../escenario/entities/escenario.entity");
const typeorm_1 = require("typeorm");
const JoinColumn_1 = require("typeorm/decorator/relations/JoinColumn");
var EstadoEvento;
(function (EstadoEvento) {
    EstadoEvento["PROGRAMADO"] = "programado";
    EstadoEvento["EN_CURSO"] = "en_curso";
    EstadoEvento["FINALIZADO"] = "finalizado";
    EstadoEvento["CANCELADO"] = "cancelado";
})(EstadoEvento || (exports.EstadoEvento = EstadoEvento = {}));
let Evento = class Evento {
};
exports.Evento = Evento;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], Evento.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: false }),
    __metadata("design:type", String)
], Evento.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: false }),
    __metadata("design:type", String)
], Evento.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: false }),
    __metadata("design:type", String)
], Evento.prototype, "fecha", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time', nullable: false }),
    __metadata("design:type", String)
], Evento.prototype, "hora", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: EstadoEvento, default: EstadoEvento.PROGRAMADO }),
    __metadata("design:type", String)
], Evento.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: false, default: 0 }),
    __metadata("design:type", Number)
], Evento.prototype, "precioBase", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], Evento.prototype, "imagenUrl", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => escenario_entity_1.Escenario, (escenario) => escenario.eventos),
    (0, JoinColumn_1.JoinColumn)(),
    __metadata("design:type", escenario_entity_1.Escenario)
], Evento.prototype, "escenario", void 0);
exports.Evento = Evento = __decorate([
    (0, typeorm_1.Entity)()
], Evento);
//# sourceMappingURL=evento.entity.js.map