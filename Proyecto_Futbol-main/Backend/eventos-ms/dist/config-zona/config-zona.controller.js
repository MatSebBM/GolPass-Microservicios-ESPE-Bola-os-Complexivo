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
exports.ConfigZonaController = void 0;
const common_1 = require("@nestjs/common");
const config_zona_service_1 = require("./config-zona.service");
const update_zona_config_dto_1 = require("./dto/update-zona-config.dto");
const seccion_entity_1 = require("../seccion/entities/seccion.entity");
let ConfigZonaController = class ConfigZonaController {
    constructor(configZonaService) {
        this.configZonaService = configZonaService;
    }
    findAll() {
        return this.configZonaService.findAll();
    }
    update(tipo, dto) {
        return this.configZonaService.update(tipo, dto);
    }
};
exports.ConfigZonaController = ConfigZonaController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConfigZonaController.prototype, "findAll", null);
__decorate([
    (0, common_1.Patch)(':tipo'),
    __param(0, (0, common_1.Param)('tipo')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_zona_config_dto_1.UpdateZonaConfigDto]),
    __metadata("design:returntype", void 0)
], ConfigZonaController.prototype, "update", null);
exports.ConfigZonaController = ConfigZonaController = __decorate([
    (0, common_1.Controller)('config/zonas'),
    __metadata("design:paramtypes", [config_zona_service_1.ConfigZonaService])
], ConfigZonaController);
//# sourceMappingURL=config-zona.controller.js.map