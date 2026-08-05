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
exports.EventosClientService = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
let EventosClientService = class EventosClientService {
    constructor(httpService, configService) {
        this.httpService = httpService;
        this.configService = configService;
        this.baseUrl = this.configService.get('EVENTOS_MS_URL', 'http://localhost:3000');
    }
    async listEventos() {
        try {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/evento`));
            return data;
        }
        catch {
            return [];
        }
    }
    async getEvento(eventoId) {
        try {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/evento/${eventoId}`));
            return data;
        }
        catch (error) {
            if (error.response?.status === 404) {
                throw new common_1.NotFoundException(`Evento ${eventoId} no encontrado en eventos-ms`);
            }
            throw new common_1.BadGatewayException('No se pudo contactar a eventos-ms');
        }
    }
    async patchAsientoEstado(asientoId, estado) {
        try {
            await (0, rxjs_1.firstValueFrom)(this.httpService.patch(`${this.baseUrl}/asiento/${asientoId}`, { estado }));
        }
        catch (error) {
            throw new common_1.BadGatewayException(`No se pudo actualizar el asiento ${asientoId} en eventos-ms`);
        }
    }
    evertoADetalle(evento) {
        return {
            id: evento.id,
            nombre: evento.nombre,
            fecha: evento.fecha,
            hora: evento.hora,
            precioBase: Number(evento.precioBase),
            estadioNombre: evento.escenario?.nombre ?? '',
        };
    }
    buscarAsientos(evento, asientoIds) {
        const encontrados = [];
        const secciones = evento.escenario?.seccion ?? [];
        for (const seccion of secciones) {
            for (const fila of seccion.fila ?? []) {
                for (const asiento of fila.asiento ?? []) {
                    if (asientoIds.includes(asiento.id)) {
                        encontrados.push({
                            asientoId: asiento.id,
                            numeroAsiento: asiento.numero,
                            filaNombre: fila.nombre,
                            zona: seccion.nombre,
                            multiplicador: Number(seccion.multiplicador),
                            estado: asiento.estado,
                        });
                    }
                }
            }
        }
        return encontrados;
    }
};
exports.EventosClientService = EventosClientService;
exports.EventosClientService = EventosClientService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService])
], EventosClientService);
//# sourceMappingURL=eventos-client.service.js.map