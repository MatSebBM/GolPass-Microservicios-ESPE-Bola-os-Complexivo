"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilaModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const fila_service_1 = require("./fila.service");
const fila_controller_1 = require("./fila.controller");
const fila_entity_1 = require("./entities/fila.entity");
const seccion_entity_1 = require("../seccion/entities/seccion.entity");
let FilaModule = class FilaModule {
};
exports.FilaModule = FilaModule;
exports.FilaModule = FilaModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([fila_entity_1.Fila, seccion_entity_1.Seccion])],
        controllers: [fila_controller_1.FilaController],
        providers: [fila_service_1.FilaService],
    })
], FilaModule);
//# sourceMappingURL=fila.module.js.map