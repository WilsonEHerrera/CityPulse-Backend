import { redisClient } from "../../redis";
import { NoticiaModel, INoticia } from "./noticias.model";

export interface FiltrosNoticia {
  tipo_servicio?: string;
  barrio?: string;
  fecha?: string;
  limit?: string;
}

const TTL = 300;

export const noticiasService = {
  async getAll(filtros: FiltrosNoticia = {}): Promise<INoticia[]> {
    const cacheKey = `noticias:${JSON.stringify(filtros)}`;

    const cached = await redisClient.get(cacheKey);
    if (cached) {
      console.log("Respondiendo desde cache");
      return JSON.parse(cached) as INoticia[];
    }

    const query: Record<string, unknown> = {};

    if (filtros.tipo_servicio) {
      query.tipo_servicio = filtros.tipo_servicio;
    }

    if (filtros.barrio) {
      query["programaciones.barrios"] = {
        $regex: filtros.barrio,
        $options: "i",
      };
    }

    if (filtros.fecha) {
      const fecha = new Date(filtros.fecha);
      query["programaciones.fecha"] = fecha;
    }

    const resultado = await NoticiaModel.find(query)
      .sort({ created_at: -1 })
      .limit(filtros.limit ? parseInt(filtros.limit) : 0)
      .lean();

    // const resultado = await NoticiaModel.find(query).lean();

    await redisClient.setEx(cacheKey, TTL, JSON.stringify(resultado));
    return resultado as INoticia[];
  },

  async getById(id: string): Promise<INoticia | null> {
    const cacheKey = `noticia:${id}`;

    const cached = await redisClient.get(cacheKey);
    if (cached) {
      console.log("Respondiendo desde cache");
      return JSON.parse(cached) as INoticia;
    }

    const noticia = await NoticiaModel.findById(id).lean();

    if (noticia) {
      await redisClient.setEx(cacheKey, TTL, JSON.stringify(noticia));
    }

    return noticia as INoticia | null;
  },

  async invalidarCache(): Promise<void> {
    const keys = await redisClient.keys("noticias:*");
    if (keys.length > 0) {
      await redisClient.del(keys);
      console.log(`Cache invalidado: ${keys.length} claves eliminadas`);
    }
  },
};
