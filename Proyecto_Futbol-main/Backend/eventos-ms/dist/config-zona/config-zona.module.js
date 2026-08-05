"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigZonaModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const zona_config_entity_1 = require("./entities/zona-config.entity");
const config_zona_service_1 = require("./config-zona.service");
const config_zona_controller_1 = require("./config-zona.controller");
let ConfigZonaModule = class ConfigZonaModule {
};
exports.ConfigZonaModule = ConfigZonaModule;
exports.ConfigZonaModule = ConfigZonaModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([zona_config_entity_1.ZonaConfig])],
        controllers: [config_zona_controller_1.ConfigZonaController],
        providers: [config_zona_service_1.ConfigZonaService],
        exports: [config_zona_service_1.ConfigZonaService],
    })
], ConfigZonaModule);
//# sourceMappingURL=config-zona.module.js.map