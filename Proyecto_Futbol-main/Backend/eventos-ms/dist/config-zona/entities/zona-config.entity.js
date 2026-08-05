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
exports.ZonaConfig = void 0;
const typeorm_1 = require("typeorm");
const seccion_entity_1 = require("../../seccion/entities/seccion.entity");
let ZonaConfig = class ZonaConfig {
};
exports.ZonaConfig = ZonaConfig;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ZonaConfig.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: seccion_entity_1.TipoSeccion, unique: true }),
    __metadata("design:type", String)
], ZonaConfig.prototype, "tipo", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255, nullable: false }),
    __metadata("design:type", String)
], ZonaConfig.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 4, scale: 2, default: 1.0 }),
    __metadata("design:type", Number)
], ZonaConfig.prototype, "multiplicador", void 0);
exports.ZonaConfig = ZonaConfig = __decorate([
    (0, typeorm_1.Entity)()
], ZonaConfig);
//# sourceMappingURL=zona-config.entity.js.map