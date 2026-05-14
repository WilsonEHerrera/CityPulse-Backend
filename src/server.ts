import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectDB } from "./db";
import { connectRedis } from "./redis";

const PORT = process.env.PORT ?? 3001;

async function main(): Promise<void> {
  await connectDB();
  await connectRedis();

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

main().catch(console.error);