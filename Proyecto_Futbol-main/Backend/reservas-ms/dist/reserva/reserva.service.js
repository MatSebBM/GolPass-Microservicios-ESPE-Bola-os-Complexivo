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
var ReservaService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservaService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const schedule_1 = require("@nestjs/schedule");
const reserva_entity_1 = require("./entities/reserva.entity");
const eventos_client_service_1 = require("../eventos-client/eventos-client.service");
const ticket_entity_1 = require("../ticket/entities/ticket.entity");
const pago_entity_1 = require("../pago/entities/pago.entity");
const MINUTOS_EXPIRACION = 10;
const MAX_ENTRADAS_POR_PARTIDO = 6;
let ReservaService = ReservaService_1 = class ReservaService {
    constructor(reservaRepository, ticketRepository, pagoRepository, eventosClient) {
        this.reservaRepository = reservaRepository;
        this.ticketRepository = ticketRepository;
        this.pagoRepository = pagoRepository;
        this.eventosClient = eventosClient;
        this.logger = new common_1.Logger(ReservaService_1.name);
    }
    async create(dto) {
        const evento = await this.eventosClient.getEvento(dto.eventoId);
        const eventoDetalle = this.eventosClient.evertoADetalle(evento);
        const asientos = this.eventosClient.buscarAsientos(evento, dto.asientoIds);
        if (asientos.length !== dto.asientoIds.length) {
            throw new common_1.NotFoundException('Uno o más asientos no pertenecen a este evento');
        }
        const noDisponibles = asientos.filter((a) => a.estado !== 'disponible');
        if (noDisponibles.length > 0) {
            throw new common_1.ConflictException(`Los siguientes asientos ya no están disponibles: ${noDisponibles.map((a) => a.numeroAsiento).join(', ')}`);
        }
        const reservasExistentes = await this.reservaRepository.find({
            where: { usuarioId: dto.usuarioId, eventoId: dto.eventoId },
        });
        const entradasActivas = reservasExistentes
            .filter((r) => r.estado === reserva_entity_1.EstadoReserva.PENDIENTE || r.estado === reserva_entity_1.EstadoReserva.CONFIRMADA)
            .reduce((sum, r) => sum + r.detalleAsientos.length, 0);
        if (entradasActivas + dto.asientoIds.length > MAX_ENTRADAS_POR_PARTIDO) {
            throw new common_1.ConflictException(`Ya tienes ${entradasActivas} entrada(s) activa(s) para este partido. Máximo ${MAX_ENTRADAS_POR_PARTIDO} por cliente.`);
        }
        const marcados = [];
        try {
            for (const asiento of asientos) {
                await this.eventosClient.patchAsientoEstado(asiento.asientoId, 'reservado');
                marcados.push(asiento.asientoId);
            }
        }
        catch (error) {
            for (const asientoId of marcados) {
                await this.eventosClient.patchAsientoEstado(asientoId, 'disponible').catch(() => undefined);
            }
            throw error;
        }
        const detalleAsientos = asientos.map((a) => ({
            asientoId: a.asientoId,
            numeroAsiento: a.numeroAsiento,
            filaNombre: a.filaNombre,
            zona: a.zona,
            precio: eventoDetalle.precioBase * a.multiplicador,
        }));
        const montoTotal = detalleAsientos.reduce((sum, d) => sum + d.precio, 0);
        const ahora = new Date();
        const expiraEn = new Date(ahora.getTime() + MINUTOS_EXPIRACION * 60 * 1000);
        const reserva = this.reservaRepository.create({
            usuarioId: dto.usuarioId,
            eventoId: dto.eventoId,
            eventoNombre: eventoDetalle.nombre,
            eventoFechaHora: `${eventoDetalle.fecha}T${eventoDetalle.hora}`,
            estadioNombre: eventoDetalle.estadioNombre,
            estado: reserva_entity_1.EstadoReserva.PENDIENTE,
            fechaReserva: ahora,
            expiraEn,
            montoTotal,
            detalleAsientos,
        });
        return this.reservaRepository.save(reserva);
    }
    async findOne(id) {
        const reserva = await this.reservaRepository.findOneBy({ id });
        if (!reserva) {
            throw new common_1.NotFoundException(`Reserva ${id} no encontrada`);
        }
        return reserva;
    }
    async findAll(filtros) {
        const where = {};
        if (filtros.eventoId)
            where.eventoId = filtros.eventoId;
        if (filtros.estado)
            where.estado = filtros.estado;
        return this.reservaRepository.find({ where, order: { fechaReserva: 'DESC' } });
    }
    assertOwnerOrAdmin(reserva, requester) {
        if (!requester.isAdmin && reserva.usuarioId !== requester.id) {
            throw new common_1.ForbiddenException('No puede operar sobre una reserva de otro usuario');
        }
    }
    async pagar(id, requester, metodo = 'tarjeta') {
        const reserva = await this.findOne(id);
        this.assertOwnerOrAdmin(reserva, requester);
        if (reserva.estado !== reserva_entity_1.EstadoReserva.PENDIENTE) {
            throw new common_1.ConflictException(`La reserva ${id} no está pendiente de pago`);
        }
        await this.pagoRepository.save(this.pagoRepository.create({
            reservaId: reserva.id,
            metodo,
            monto: reserva.montoTotal,
            estado: pago_entity_1.EstadoPago.APROBADO,
            fechaPago: new Date(),
        }));
        reserva.estado = reserva_entity_1.EstadoReserva.CONFIRMADA;
        await this.reservaRepository.save(reserva);
        const tickets = [];
        for (const detalle of reserva.detalleAsientos) {
            const ticket = await this.ticketRepository.save(this.ticketRepository.create({
                codigo: await this.generarCodigoTicket(),
                reservaId: reserva.id,
                usuarioId: reserva.usuarioId,
                asientoId: detalle.asientoId,
                precio: detalle.precio,
                estado: ticket_entity_1.EstadoTicket.ACTIVO,
                eventoNombre: reserva.eventoNombre,
                eventoFechaHora: reserva.eventoFechaHora,
                estadioNombre: reserva.estadioNombre,
                zona: detalle.zona,
                numeroAsiento: `${detalle.filaNombre}-${detalle.numeroAsiento}`,
            }));
            tickets.push(ticket);
            await this.eventosClient
                .patchAsientoEstado(detalle.asientoId, 'vendido')
                .catch((e) => this.logger.error(`No se pudo marcar el asiento ${detalle.asientoId} como vendido: ${e.message}`));
        }
        return { reserva, tickets };
    }
    async cancelar(id, requester) {
        const reserva = await this.findOne(id);
        this.assertOwnerOrAdmin(reserva, requester);
        if (reserva.estado !== reserva_entity_1.EstadoReserva.PENDIENTE && reserva.estado !== reserva_entity_1.EstadoReserva.CONFIRMADA) {
            throw new common_1.ConflictException(`La reserva ${id} no se puede cancelar en su estado actual`);
        }
        if (reserva.estado === reserva_entity_1.EstadoReserva.CONFIRMADA) {
            const tickets = await this.ticketRepository.find({ where: { reservaId: id } });
            const usado = tickets.some((t) => t.estado === ticket_entity_1.EstadoTicket.USADO);
            if (usado) {
                throw new common_1.ConflictException('No se puede cancelar: uno o más tickets ya fueron utilizados');
            }
            for (const ticket of tickets) {
                ticket.estado = ticket_entity_1.EstadoTicket.CANCELADO;
                await this.ticketRepository.save(ticket);
            }
        }
        await this.liberarAsientos(reserva);
        reserva.estado = reserva_entity_1.EstadoReserva.CANCELADA;
        return this.reservaRepository.save(reserva);
    }
    async expirarPendientes() {
        const vencidas = await this.reservaRepository
            .createQueryBuilder('reserva')
            .where('reserva.estado = :estado', { estado: reserva_entity_1.EstadoReserva.PENDIENTE })
            .andWhere('reserva.expiraEn < :ahora', { ahora: new Date() })
            .getMany();
        for (const reserva of vencidas) {
            await this.liberarAsientos(reserva);
            reserva.estado = reserva_entity_1.EstadoReserva.EXPIRADA;
            await this.reservaRepository.save(reserva);
            this.logger.log(`Reserva ${reserva.id} expirada y asientos liberados`);
        }
    }
    async liberarAsientos(reserva) {
        for (const detalle of reserva.detalleAsientos) {
            await this.eventosClient
                .patchAsientoEstado(detalle.asientoId, 'disponible')
                .catch((e) => this.logger.error(`No se pudo liberar el asiento ${detalle.asientoId}: ${e.message}`));
        }
    }
    async generarCodigoTicket() {
        let codigo;
        let existe;
        do {
            const numero = Math.floor(100000 + Math.random() * 900000);
            codigo = `TKT-${numero}`;
            existe = await this.ticketRepository.findOneBy({ codigo });
        } while (existe);
        return codigo;
    }
};
exports.ReservaService = ReservaService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_MINUTE),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ReservaService.prototype, "expirarPendientes", null);
exports.ReservaService = ReservaService = ReservaService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(reserva_entity_1.Reserva)),
    __param(1, (0, typeorm_1.InjectRepository)(ticket_entity_1.Ticket)),
    __param(2, (0, typeorm_1.InjectRepository)(pago_entity_1.Pago)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        eventos_client_service_1.EventosClientService])
], ReservaService);
//# sourceMappingURL=reserva.service.js.map