import express from "express";
import cors from "cors";
import interactionRoutes from "./routes/interaction.routes";
import policyRoutes from "./routes/policy.routes";
import { initializeDatabase } from "./database/schema";
import { env } from "./config/env";

initializeDatabase();
const app = express();

const corsMiddleware = cors({
    origin: [env.URL_FRONT],
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    credentials: false,
});

app.use(corsMiddleware);
app.use(express.json());

app.use("/policies", interactionRoutes);
app.use("/policies", policyRoutes);

export default app;
