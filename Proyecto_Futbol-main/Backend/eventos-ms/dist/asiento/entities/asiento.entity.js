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
exports.Asiento = exports.TipoAsiento = exports.EstadoAsiento = void 0;
const typeorm_1 = require("typeorm");
const fila_entity_1 = require("../../fila/entities/fila.entity");
var EstadoAsiento;
(function (EstadoAsiento) {
    EstadoAsiento["DISPONIBLE"] = "disponible";
    EstadoAsiento["RESERVADO"] = "reservado";
    EstadoAsiento["VENDIDO"] = "vendido";
})(EstadoAsiento || (exports.EstadoAsiento = EstadoAsiento = {}));
var TipoAsiento;
(function (TipoAsiento) {
    TipoAsiento["NORMAL"] = "normal";
    TipoAsiento["PREFERENCIAL"] = "preferencial";
})(TipoAsiento || (exports.TipoAsiento = TipoAsiento = {}));
let Asiento = class Asiento {
};
exports.Asiento = Asiento;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Asiento.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: false }),
    __metadata("design:type", String)
], Asiento.prototype, "numero", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: TipoAsiento, default: TipoAsiento.NORMAL }),
    __metadata("design:type", String)
], Asiento.prototype, "tipo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: EstadoAsiento, default: EstadoAsiento.DISPONIBLE }),
    __metadata("design:type", String)
], Asiento.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => fila_entity_1.Fila, (fila) => fila.asiento, { onDelete: 'CASCADE' }),
    __metadata("design:type", fila_entity_1.Fila)
], Asiento.prototype, "fila", void 0);
exports.Asiento = Asiento = __decorate([
    (0, typeorm_1.Entity)()
], Asiento);
//# sourceMappingURL=asiento.entity.js.map