import "reflect-metadata";
import { app } from "./app";
import { AppDataSource } from "./config/database";
import { env } from "./config/environment";

async function startServer() {
  try {
    await AppDataSource.initialize();
    console.log("✅ Database connected");

    app.listen(env.port, () => {
      console.log(`🚀 AquaSmart backend running on port ${env.port}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server", error);
    process.exit(1);
  }
}

startServer();
