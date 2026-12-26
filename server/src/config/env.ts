import dotenv from "dotenv";
import path from "node:path";
import { getJwtSecret } from "./jwt";

const serverRoot = path.resolve(__dirname, "../..");

dotenv.config({ path: path.join(serverRoot, ".env") });

process.env.JWT_SECRET = getJwtSecret();
