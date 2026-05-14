import mongoose, { Schema, Document } from "mongoose";

export interface Programacion {
  fecha: Date;
  horario: string;
  barrios: string[];
}

export interface INoticia extends Document<string> {
  _id: string;
  descripcion: string;
  fecha_inicio: Date;
  fecha_fin: Date;
  fuente: string;
  tipo_servicio: string;
  programaciones: Programacion[];
  created_at: Date;
}

const ProgramacionSchema = new Schema<Programacion>(
  {
    fecha: { type: Date, required: true },
    horario: { type: String, required: true },
    barrios: { type: [String], required: true },
  },
  { _id: false },
);

const NoticiaSchema = new Schema<INoticia>(
  {
    _id: { type: String },
    descripcion: { type: String, required: true },
    fecha_inicio: { type: Date, required: true },
    fecha_fin: { type: Date, required: true },
    fuente: { type: String, required: true },
    tipo_servicio: { type: String, required: true },
    programaciones: { type: [ProgramacionSchema], required: true },
    created_at: { type: Date },
  },
  { _id: false },
);

export const NoticiaModel = mongoose.model<INoticia>(
  "Noticia",
  NoticiaSchema,
  "cortes",
);
