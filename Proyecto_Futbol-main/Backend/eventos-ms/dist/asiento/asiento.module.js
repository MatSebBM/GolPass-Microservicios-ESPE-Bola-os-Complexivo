"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AsientoModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const asiento_service_1 = require("./asiento.service");
const asiento_controller_1 = require("./asiento.controller");
const asiento_entity_1 = require("./entities/asiento.entity");
const fila_entity_1 = require("../fila/entities/fila.entity");
let AsientoModule = class AsientoModule {
};
exports.AsientoModule = AsientoModule;
exports.AsientoModule = AsientoModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([asiento_entity_1.Asiento, fila_entity_1.Fila])],
        controllers: [asiento_controller_1.AsientoController],
        providers: [asiento_service_1.AsientoService],
    })
], AsientoModule);
//# sourceMappingURL=asiento.module.js.map