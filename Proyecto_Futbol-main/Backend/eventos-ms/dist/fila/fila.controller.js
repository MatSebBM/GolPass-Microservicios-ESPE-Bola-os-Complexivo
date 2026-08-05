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
exports.FilaController = void 0;
const common_1 = require("@nestjs/common");
const fila_service_1 = require("./fila.service");
const create_fila_dto_1 = require("./dto/create-fila.dto");
const update_fila_dto_1 = require("./dto/update-fila.dto");
let FilaController = class FilaController {
    constructor(filaService) {
        this.filaService = filaService;
    }
    create(createFilaDto) {
        return this.filaService.create(createFilaDto);
    }
    findAll() {
        return this.filaService.findAll();
    }
    findOne(id) {
        return this.filaService.findOne(id);
    }
    update(id, updateFilaDto) {
        return this.filaService.update(id, updateFilaDto);
    }
    remove(id) {
        return this.filaService.remove(id);
    }
};
exports.FilaController = FilaController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_fila_dto_1.CreateFilaDto]),
    __metadata("design:returntype", void 0)
], FilaController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FilaController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FilaController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_fila_dto_1.UpdateFilaDto]),
    __metadata("design:returntype", void 0)
], FilaController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FilaController.prototype, "remove", null);
exports.FilaController = FilaController = __decorate([
    (0, common_1.Controller)('fila'),
    __metadata("design:paramtypes", [fila_service_1.FilaService])
], FilaController);
//# sourceMappingURL=fila.controller.js.map