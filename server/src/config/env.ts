import dotenv from "dotenv";
import path from "node:path";

const serverRoot = path.resolve(__dirname, "../..");

dotenv.config({ path: path.join(serverRoot, ".env") });
