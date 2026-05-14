import { Router } from "express";
import { noticiasController } from "./noticias.controller";

const router = Router();

router.get("/", noticiasController.getAll);
router.get("/:id", noticiasController.getById);
router.post("/cache/invalidar", noticiasController.invalidarCache);

export default router;