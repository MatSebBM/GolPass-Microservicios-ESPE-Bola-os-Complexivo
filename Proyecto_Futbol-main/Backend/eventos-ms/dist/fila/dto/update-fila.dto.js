"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFilaDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_fila_dto_1 = require("./create-fila.dto");
class UpdateFilaDto extends (0, mapped_types_1.PartialType)(create_fila_dto_1.CreateFilaDto) {
}
exports.UpdateFilaDto = UpdateFilaDto;
//# sourceMappingURL=update-fila.dto.js.map