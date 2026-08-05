import { Response } from 'express';
import { ReportesService } from './reportes.service';
import { AuthUser } from '../auth/jwt.guard';
export declare class ReportesController {
    private readonly reportesService;
    constructor(reportesService: ReportesService);
    misReservas(usuarioId: string, req: {
        user: AuthUser;
    }, res: Response): Promise<void>;
    general(fechaInicio: string | undefined, fechaFin: string | undefined, eventoId: string | undefined, estado: string | undefined, res: Response): Promise<void>;
}
