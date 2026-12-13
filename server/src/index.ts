import "./config/env";

// Fix for SSL certificate verification issues with corporate proxies/firewalls
// Only disable in development - in production, proper certificates should be used
if (process.env.NODE_ENV !== "production") {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  console.log("⚠️  SSL verification disabled for development (Gemini API fix)");
}

import app from "./app";
import { connectDatabase } from "./config/prisma";

const PORT = Number(process.env.PORT) || 5000;

const start = async (): Promise<void> => {
  try {
    await connectDatabase();
    console.log("Connected to PostgreSQL");
  } catch (error) {
    console.error(
      "Database is unavailable. Check DATABASE_URL in server/.env and ensure PostgreSQL is running."
    );
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`AI Humanizer server listening on http://localhost:${PORT}`);
  });
};

void start();
