"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEscenarioDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_escenario_dto_1 = require("./create-escenario.dto");
class UpdateEscenarioDto extends (0, mapped_types_1.PartialType)(create_escenario_dto_1.CreateEscenarioDto) {
}
exports.UpdateEscenarioDto = UpdateEscenarioDto;
//# sourceMappingURL=update-escenario.dto.js.map