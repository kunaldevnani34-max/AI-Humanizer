import "./config/env";

import app from "./app";
import { connectDatabase } from "./config/prisma";

const PORT = Number(process.env.PORT) || 5000;

const start = async (): Promise<void> => {
  try {
    await connectDatabase();
    console.log("Connected to PostgreSQL");
  } catch (error) {
    console.error(
      "Database is unavailable. Check DATABASE_URL and ensure the IPv4 Supabase pooler is reachable."
    );
    console.error(error instanceof Error ? error.message : error);
  }

  app.listen(PORT, () => {
    console.log(`AI Humanizer server listening on http://localhost:${PORT}`);
  });
};

void start();
