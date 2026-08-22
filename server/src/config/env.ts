import dotenv from "dotenv";

dotenv.config({ path: process.cwd().endsWith("server") ? "../.env" : ".env" });
