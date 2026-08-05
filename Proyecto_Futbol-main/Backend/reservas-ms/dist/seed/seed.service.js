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
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
const reserva_entity_1 = require("../reserva/entities/reserva.entity");
const ticket_entity_1 = require("../ticket/entities/ticket.entity");
const eventos_client_service_1 = require("../eventos-client/eventos-client.service");
const DEMO_USUARIOS = [
    { username: 'cliente@gmail.com', password: 'password123' },
    { username: 'mixto@espe.edu.ec', password: 'password123' },
];
let SeedService = SeedService_1 = class SeedService {
    constructor(reservaRepository, ticketRepository, eventosClient, httpService, configService) {
        this.reservaRepository = reservaRepository;
        this.ticketRepository = ticketRepository;
        this.eventosClient = eventosClient;
        this.httpService = httpService;
        this.configService = configService;
        this.logger = new common_1.Logger(SeedService_1.name);
    }
    async onApplicationBootstrap() {
        const count = await this.reservaRepository.count();
        if (count > 0) {
            this.logger.log('Ya existen reservas, se omite la siembra de datos demo.');
            return;
        }
        try {
            const eventos = await this.eventosClient.listEventos();
            if (eventos.length === 0) {
                this.logger.warn('No hay eventos en eventos-ms todavía; se omite la siembra de reservas demo.');
                return;
            }
            const usuarios = await this.loginDemoUsuarios();
            if (usuarios.length === 0) {
                this.logger.warn('No se pudo autenticar a los usuarios demo en master-ms; se omite la siembra de reservas.');
                return;
            }
            let creadas = 0;
            for (let i = 0; i < Math.min(2, eventos.length); i++) {
                const evento = await this.eventosClient.getEvento(eventos[i].id);
                const eventoDetalle = this.eventosClient.evertoADetalle(evento);
                const asientosDisponibles = this.listarAsientosDisponibles(evento);
                for (let u = 0; u < usuarios.length; u++) {
                    const usuarioId = usuarios[u];
                    const asientos = asientosDisponibles.splice(0, 2);
                    if (asientos.length === 0)
                        continue;
                    const detalleAsientos = asientos.map((a) => ({
                        asientoId: a.asientoId,
                        numeroAsiento: a.numeroAsiento,
                        filaNombre: a.filaNombre,
                        zona: a.zona,
                        precio: eventoDetalle.precioBase * a.multiplicador,
                    }));
                    const montoTotal = detalleAsientos.reduce((sum, d) => sum + d.precio, 0);
                    const confirmar = (i + u) % 2 === 0;
                    const reserva = await this.reservaRepository.save(this.reservaRepository.create({
                        usuarioId,
                        eventoId: eventoDetalle.id,
                        eventoNombre: eventoDetalle.nombre,
                        eventoFechaHora: `${eventoDetalle.fecha}T${eventoDetalle.hora}`,
                        estadioNombre: eventoDetalle.estadioNombre,
                        estado: confirmar ? reserva_entity_1.EstadoReserva.CONFIRMADA : reserva_entity_1.EstadoReserva.PENDIENTE,
                        fechaReserva: new Date(),
                        expiraEn: confirmar ? null : new Date(Date.now() + 10 * 60 * 1000),
                        montoTotal,
                        detalleAsientos,
                    }));
                    for (const asiento of asientos) {
                        const nuevoEstado = confirmar ? 'vendido' : 'reservado';
                        await this.eventosClient.patchAsientoEstado(asiento.asientoId, nuevoEstado).catch(() => undefined);
                    }
                    if (confirmar) {
                        for (const detalle of detalleAsientos) {
                            await this.ticketRepository.save(this.ticketRepository.create({
                                codigo: `TKT-${Math.floor(100000 + Math.random() * 900000)}`,
                                reservaId: reserva.id,
                                usuarioId,
                                asientoId: detalle.asientoId,
                                precio: detalle.precio,
                                estado: ticket_entity_1.EstadoTicket.ACTIVO,
                                eventoNombre: reserva.eventoNombre,
                                eventoFechaHora: reserva.eventoFechaHora,
                                estadioNombre: reserva.estadioNombre,
                                zona: detalle.zona,
                                numeroAsiento: `${detalle.filaNombre}-${detalle.numeroAsiento}`,
                            }));
                        }
                    }
                    creadas++;
                }
            }
            this.logger.log(`Sembradas ${creadas} reservas demo.`);
        }
        catch (error) {
            this.logger.warn(`No se pudo sembrar reservas demo: ${error.message}`);
        }
    }
    listarAsientosDisponibles(evento) {
        const disponibles = [];
        const secciones = evento.escenario?.seccion ?? [];
        for (const seccion of secciones) {
            for (const fila of seccion.fila ?? []) {
                for (const asiento of fila.asiento ?? []) {
                    if (asiento.estado === 'disponible') {
                        disponibles.push({
                            asientoId: asiento.id,
                            numeroAsiento: asiento.numero,
                            filaNombre: fila.nombre,
                            zona: seccion.nombre,
                            multiplicador: Number(seccion.multiplicador),
                        });
                    }
                }
            }
        }
        return disponibles;
    }
    async loginDemoUsuarios() {
        const masterUrl = this.configService.get('MASTER_MS_URL', 'http://localhost:8080');
        const ids = [];
        for (const credenciales of DEMO_USUARIOS) {
            try {
                const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${masterUrl}/api/auth/login`, credenciales));
                if (data?.user?.id) {
                    ids.push(data.user.id);
                }
            }
            catch (error) {
                this.logger.warn(`No se pudo autenticar a ${credenciales.username} en master-ms: ${error.message}`);
            }
        }
        return ids;
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(reserva_entity_1.Reserva)),
    __param(1, (0, typeorm_1.InjectRepository)(ticket_entity_1.Ticket)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        eventos_client_service_1.EventosClientService,
        axios_1.HttpService,
        config_1.ConfigService])
], SeedService);
//# sourceMappingURL=seed.service.js.map