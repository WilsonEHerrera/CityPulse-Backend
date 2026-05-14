import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import { ApiResponse } from "./shared/ApiResponse";
import morgan from "morgan";

import noticiasRouter from "./modules/noticias/noticias.router";
import { errorHandler } from "./shared/errorHandler";
import { notFound } from "./shared/notFound";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN ?? "*" }));
app.use(express.json());
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: ApiResponse.fail("Demasiadas peticiones, intenta mas tarde"),
}));

app.use(morgan("dev"));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/noticias", noticiasRouter);

app.use(notFound);
app.use(errorHandler);

export default app;