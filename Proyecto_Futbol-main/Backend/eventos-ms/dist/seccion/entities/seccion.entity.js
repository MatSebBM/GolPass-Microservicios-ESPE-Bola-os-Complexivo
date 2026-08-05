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
exports.Seccion = exports.TipoSeccion = void 0;
const escenario_entity_1 = require("../../escenario/entities/escenario.entity");
const fila_entity_1 = require("../../fila/entities/fila.entity");
const typeorm_1 = require("typeorm");
var TipoSeccion;
(function (TipoSeccion) {
    TipoSeccion["PALCO"] = "palcos";
    TipoSeccion["TRIBUNA"] = "tribunas";
    TipoSeccion["PREFERENCIA"] = "preferencia";
    TipoSeccion["GENERAL"] = "general";
})(TipoSeccion || (exports.TipoSeccion = TipoSeccion = {}));
let Seccion = class Seccion {
};
exports.Seccion = Seccion;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], Seccion.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: false }),
    __metadata("design:type", String)
], Seccion.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255 }),
    __metadata("design:type", String)
], Seccion.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Seccion.prototype, "capacidad", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: TipoSeccion, default: TipoSeccion.GENERAL }),
    __metadata("design:type", String)
], Seccion.prototype, "tipo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 4, scale: 2, default: 1.0 }),
    __metadata("design:type", Number)
], Seccion.prototype, "multiplicador", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => escenario_entity_1.Escenario, (escenario) => escenario.seccion),
    __metadata("design:type", escenario_entity_1.Escenario)
], Seccion.prototype, "escenario", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => fila_entity_1.Fila, (fila) => fila.seccion),
    __metadata("design:type", fila_entity_1.Fila)
], Seccion.prototype, "fila", void 0);
exports.Seccion = Seccion = __decorate([
    (0, typeorm_1.Entity)()
], Seccion);
//# sourceMappingURL=seccion.entity.js.map