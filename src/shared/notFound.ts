import { Request, Response } from "express";
import { ApiResponse } from "./ApiResponse";

export function notFound(req: Request, res: Response): void {
  res.status(404).json(
    ApiResponse.fail(`Ruta no encontrada: ${req.method} ${req.path}`)
  );
}