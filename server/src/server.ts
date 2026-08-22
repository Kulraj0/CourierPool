import "./config/env.js";
import { app } from "./app.js";
import { connectDatabase } from "./config/database.js";

const port = Number(process.env.PORT ?? 4000);
if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured");
await connectDatabase();
app.listen(port, () => console.log(`CourierPool API running on http://localhost:${port}`));
