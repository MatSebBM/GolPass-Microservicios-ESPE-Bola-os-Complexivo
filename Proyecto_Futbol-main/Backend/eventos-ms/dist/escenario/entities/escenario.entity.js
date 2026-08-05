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
exports.Escenario = void 0;
const evento_entity_1 = require("../../evento/entities/evento.entity");
const typeorm_1 = require("typeorm");
const OneToMany_1 = require("typeorm/decorator/relations/OneToMany");
const seccion_entity_1 = require("../../seccion/entities/seccion.entity");
let Escenario = class Escenario {
};
exports.Escenario = Escenario;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Escenario.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: false }),
    __metadata("design:type", String)
], Escenario.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: false }),
    __metadata("design:type", String)
], Escenario.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: false }),
    __metadata("design:type", String)
], Escenario.prototype, "ubicacion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: false }),
    __metadata("design:type", Number)
], Escenario.prototype, "capacidad", void 0);
__decorate([
    (0, OneToMany_1.OneToMany)(() => evento_entity_1.Evento, (evento) => evento.escenario),
    __metadata("design:type", Array)
], Escenario.prototype, "eventos", void 0);
__decorate([
    (0, OneToMany_1.OneToMany)(() => seccion_entity_1.Seccion, (seccion) => seccion.escenario),
    __metadata("design:type", Array)
], Escenario.prototype, "seccion", void 0);
exports.Escenario = Escenario = __decorate([
    (0, typeorm_1.Entity)()
], Escenario);
//# sourceMappingURL=escenario.entity.js.map