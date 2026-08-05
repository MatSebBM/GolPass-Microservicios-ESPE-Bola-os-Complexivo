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
exports.EscenarioController = void 0;
const common_1 = require("@nestjs/common");
const escenario_service_1 = require("./escenario.service");
const create_escenario_dto_1 = require("./dto/create-escenario.dto");
const update_escenario_dto_1 = require("./dto/update-escenario.dto");
let EscenarioController = class EscenarioController {
    constructor(escenarioService) {
        this.escenarioService = escenarioService;
    }
    create(createEscenarioDto) {
        return this.escenarioService.create(createEscenarioDto);
    }
    findAll() {
        return this.escenarioService.findAll();
    }
    findOne(id) {
        return this.escenarioService.findOne(id);
    }
    update(id, updateEscenarioDto) {
        return this.escenarioService.update(id, updateEscenarioDto);
    }
    remove(id) {
        return this.escenarioService.remove(id);
    }
};
exports.EscenarioController = EscenarioController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_escenario_dto_1.CreateEscenarioDto]),
    __metadata("design:returntype", void 0)
], EscenarioController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EscenarioController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EscenarioController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_escenario_dto_1.UpdateEscenarioDto]),
    __metadata("design:returntype", void 0)
], EscenarioController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EscenarioController.prototype, "remove", null);
exports.EscenarioController = EscenarioController = __decorate([
    (0, common_1.Controller)('escenario'),
    __metadata("design:paramtypes", [escenario_service_1.EscenarioService])
], EscenarioController);
//# sourceMappingURL=escenario.controller.js.map