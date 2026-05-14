import { Request, Response, NextFunction } from "express";
import { noticiasService, FiltrosNoticia } from "./noticias.service";
import { ApiResponse } from "../../shared/ApiResponse";

export const noticiasController = {
  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const filtros: FiltrosNoticia = {};

      if (req.query.tipo_servicio) filtros.tipo_servicio = String(req.query.tipo_servicio);
      if (req.query.barrio) filtros.barrio = String(req.query.barrio);
      if (req.query.fecha) filtros.fecha = String(req.query.fecha);
      if (req.query.limit) filtros.limit = String(req.query.limit);

      const data = await noticiasService.getAll(filtros);
      res.json(ApiResponse.ok(data, `${data.length} noticias encontradas`));
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = String(req.params.id);

      if (!id) {
        res.status(400).json(ApiResponse.fail("El id es requerido"));
        return;
      }

      const noticia = await noticiasService.getById(id);

      if (!noticia) {
        res.status(404).json(ApiResponse.fail("Noticia no encontrada"));
        return;
      }

      res.json(ApiResponse.ok(noticia));
    } catch (err) {
      next(err);
    }
  },

  async invalidarCache(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await noticiasService.invalidarCache();
      res.json(ApiResponse.ok(null, "Cache invalidado correctamente"));
    } catch (err) {
      next(err);
    }
  },
};