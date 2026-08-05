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
exports.Fila = void 0;
const asiento_entity_1 = require("../../asiento/entities/asiento.entity");
const seccion_entity_1 = require("../../seccion/entities/seccion.entity");
const typeorm_1 = require("typeorm");
let Fila = class Fila {
};
exports.Fila = Fila;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], Fila.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: false }),
    __metadata("design:type", String)
], Fila.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255 }),
    __metadata("design:type", String)
], Fila.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Fila.prototype, "capacidad", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => seccion_entity_1.Seccion, (seccion) => seccion.fila, { onDelete: 'CASCADE' }),
    __metadata("design:type", seccion_entity_1.Seccion)
], Fila.prototype, "seccion", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => asiento_entity_1.Asiento, (asiento) => asiento.fila),
    __metadata("design:type", asiento_entity_1.Asiento)
], Fila.prototype, "asiento", void 0);
exports.Fila = Fila = __decorate([
    (0, typeorm_1.Entity)()
], Fila);
//# sourceMappingURL=fila.entity.js.map