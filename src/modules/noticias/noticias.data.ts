export type EstadoNoticia = "programado" | "en_curso" | "finalizado";

export interface Noticia {
  id: string;
  empresa: string;
  barrios: string[];
  municipio: string;
  fechaInicio: string;
  fechaFin: string;
  descripcion: string;
  estado: EstadoNoticia;
  fuente: string;
  lat: number;
  lng: number;
  creadoEn: string;
}

export const noticias: Noticia[] = [
  {
    id: "1",
    empresa: "Acuacar",
    barrios: ["El Campestre", "Zaragocilla", "La Castellana"],
    municipio: "Cartagena",
    fechaInicio: "2025-05-11T06:00:00",
    fechaFin: "2025-05-11T18:00:00",
    descripcion:
      "Reparacion de tuberia de 12 pulgadas en la carrera 70 con calle 30.",
    estado: "programado",
    fuente: "https://www.acuacar.com",
    lat: 10.3997,
    lng: -75.5144,
    creadoEn: "2025-05-09T06:00:00",
  },
  {
    id: "2",
    empresa: "Acuacar",
    barrios: ["Torices", "San Francisco", "Canapote"],
    municipio: "Cartagena",
    fechaInicio: "2025-05-09T08:00:00",
    fechaFin: "2025-05-09T16:00:00",
    descripcion:
      "Instalacion de valvula reguladora de presion en colector principal.",
    estado: "en_curso",
    fuente: "https://www.acuacar.com",
    lat: 10.4215,
    lng: -75.5317,
    creadoEn: "2025-05-08T00:00:00",
  },
  {
    id: "3",
    empresa: "Acuacar",
    barrios: ["Manga", "Pie de la Popa"],
    municipio: "Cartagena",
    fechaInicio: "2025-05-08T07:00:00",
    fechaFin: "2025-05-08T13:00:00",
    descripcion: "Trabajos de mantenimiento en red de distribucion secundaria.",
    estado: "finalizado",
    fuente: "https://www.acuacar.com",
    lat: 10.4061,
    lng: -75.5499,
    creadoEn: "2025-05-07T00:00:00",
  },
  {
    id: "4",
    empresa: "Acuacar",
    barrios: ["Ternera", "El Recreo", "Villa Country"],
    municipio: "Cartagena",
    fechaInicio: "2025-05-12T09:00:00",
    fechaFin: "2025-05-12T17:00:00",
    descripcion:
      "Limpieza y desinfeccion de tanques de almacenamiento en zona sur.",
    estado: "programado",
    fuente: "https://www.acuacar.com",
    lat: 10.378,
    lng: -75.489,
    creadoEn: "2025-05-09T00:00:00",
  },
];