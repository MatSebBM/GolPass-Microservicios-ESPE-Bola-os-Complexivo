"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAsientoDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_asiento_dto_1 = require("./create-asiento.dto");
class UpdateAsientoDto extends (0, mapped_types_1.PartialType)(create_asiento_dto_1.CreateAsientoDto) {
}
exports.UpdateAsientoDto = UpdateAsientoDto;
//# sourceMappingURL=update-asiento.dto.js.map