import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "./ApiResponse";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error(`[Error] ${req.method} ${req.path} —`, err.message);

  res.status(500).json(
    ApiResponse.fail("Error interno del servidor")
  );
}