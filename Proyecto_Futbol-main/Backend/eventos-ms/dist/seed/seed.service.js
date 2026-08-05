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
const evento_entity_1 = require("../evento/entities/evento.entity");
const escenario_entity_1 = require("../escenario/entities/escenario.entity");
const seccion_entity_1 = require("../seccion/entities/seccion.entity");
const fila_entity_1 = require("../fila/entities/fila.entity");
const asiento_entity_1 = require("../asiento/entities/asiento.entity");
const ZONAS = [
    { tipo: seccion_entity_1.TipoSeccion.PALCO, nombre: 'Palcos', multiplicador: 2.5 },
    { tipo: seccion_entity_1.TipoSeccion.TRIBUNA, nombre: 'Tribunas', multiplicador: 1.5 },
    { tipo: seccion_entity_1.TipoSeccion.PREFERENCIA, nombre: 'Preferencia', multiplicador: 1.2 },
    { tipo: seccion_entity_1.TipoSeccion.GENERAL, nombre: 'General', multiplicador: 1.0 },
];
const FILAS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const ASIENTOS_POR_FILA = 12;
const EVENTOS_DEMO = [
    {
        nombre: 'LDU Quito vs. Barcelona SC',
        descripcion: 'Fecha de Liga Pro Serie A',
        fecha: '2026-08-15',
        hora: '19:00:00',
        precioBase: 25.0,
        imagenUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80',
        estadio: {
            nombre: 'Estadio Rodrigo Paz Delgado',
            ubicacion: 'Quito, Ecuador',
            capacidad: 41575,
        },
    },
    {
        nombre: 'El Nacional vs. Independiente del Valle',
        descripcion: 'Fecha de Liga Pro Serie A',
        fecha: '2026-08-20',
        hora: '16:00:00',
        precioBase: 15.0,
        imagenUrl: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&w=800&q=80',
        estadio: {
            nombre: 'Estadio Olímpico Atahualpa',
            ubicacion: 'Quito, Ecuador',
            capacidad: 35000,
        },
    },
    {
        nombre: 'Emelec vs. Aucas',
        descripcion: 'Fecha de Liga Pro Serie A',
        fecha: '2026-08-25',
        hora: '18:00:00',
        precioBase: 20.0,
        imagenUrl: 'https://images.unsplash.com/photo-1518605368461-1ee7e53f1a0e?auto=format&fit=crop&w=800&q=80',
        estadio: {
            nombre: 'Estadio George Capwell',
            ubicacion: 'Guayaquil, Ecuador',
            capacidad: 20000,
        },
    },
];
let SeedService = SeedService_1 = class SeedService {
    constructor(eventoRepository, escenarioRepository, seccionRepository, filaRepository, asientoRepository) {
        this.eventoRepository = eventoRepository;
        this.escenarioRepository = escenarioRepository;
        this.seccionRepository = seccionRepository;
        this.filaRepository = filaRepository;
        this.asientoRepository = asientoRepository;
        this.logger = new common_1.Logger(SeedService_1.name);
    }
    async onApplicationBootstrap() {
        const count = await this.eventoRepository.count();
        if (count > 0) {
            this.logger.log('Ya existen eventos, se omite la siembra de datos demo.');
            return;
        }
        this.logger.log('Sembrando eventos demo con escenario/secciones/filas/asientos...');
        for (const datos of EVENTOS_DEMO) {
            const escenario = await this.escenarioRepository.save(this.escenarioRepository.create({
                nombre: datos.estadio.nombre,
                descripcion: `Estadio sede de ${datos.nombre}`,
                ubicacion: datos.estadio.ubicacion,
                capacidad: datos.estadio.capacidad,
            }));
            for (const zona of ZONAS) {
                const seccion = await this.seccionRepository.save(this.seccionRepository.create({
                    nombre: zona.nombre,
                    descripcion: `Localidad ${zona.nombre}`,
                    capacidad: FILAS.length * ASIENTOS_POR_FILA,
                    tipo: zona.tipo,
                    multiplicador: zona.multiplicador,
                    escenario,
                }));
                for (const nombreFila of FILAS) {
                    const fila = await this.filaRepository.save(this.filaRepository.create({
                        nombre: nombreFila,
                        descripcion: `Fila ${nombreFila}`,
                        capacidad: ASIENTOS_POR_FILA,
                        seccion,
                    }));
                    const asientos = Array.from({ length: ASIENTOS_POR_FILA }, (_, i) => this.asientoRepository.create({
                        numero: String(i + 1),
                        fila,
                    }));
                    await this.asientoRepository.save(asientos);
                }
            }
            await this.eventoRepository.save(this.eventoRepository.create({
                nombre: datos.nombre,
                descripcion: datos.descripcion,
                fecha: datos.fecha,
                hora: datos.hora,
                precioBase: datos.precioBase,
                imagenUrl: datos.imagenUrl,
                escenario,
            }));
        }
        this.logger.log('Eventos demo creados exitosamente.');
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(evento_entity_1.Evento)),
    __param(1, (0, typeorm_1.InjectRepository)(escenario_entity_1.Escenario)),
    __param(2, (0, typeorm_1.InjectRepository)(seccion_entity_1.Seccion)),
    __param(3, (0, typeorm_1.InjectRepository)(fila_entity_1.Fila)),
    __param(4, (0, typeorm_1.InjectRepository)(asiento_entity_1.Asiento)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SeedService);
//# sourceMappingURL=seed.service.js.map