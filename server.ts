
import express, { type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";

const app = express();

// Security middleware
app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Request parsing
app.use(express.json({ limit: "100kb" }));

app.use(express.urlencoded({ extended: false, limit: "100kb" }));

// Health endpoint
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    platform: env.APP_NAME,
    environment: env.NODE_ENV,
    status: "operational",
    timestamp: new Date().toISOString(),
  });
});

// API information endpoint
app.get(`/api/${env.API_VERSION}`, (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    name: env.APP_NAME,
    version: env.API_VERSION,
    mission: "Family stability and crisis prevention",
    capabilities: [
      "household-assessment",
      "early-intervention",
      "family-stability-planning",
      "community-resource-matching",
      "multi-agency-coordination",
      "referral-tracking",
      "outcomes-measurement",
    ],
  });
});

// Centralized error handler
app.use(
  (
    error: Error,
    _req: Request,
    res: Response,
    _next: express.NextFunction
  ) => {
    console.error("Application error:", error.message);

    res.status(500).json({
      success: false,
      error: "INTERNAL_SERVER_ERROR",
      message: "An unexpected application error occurred.",
    });
  }
);

// Controlled startup
if (env.NODE_ENV !== "test") {
  app.listen(env.PORT, "0.0.0.0", () => {
    console.info(
      `${env.APP_NAME} listening on port ${env.PORT}`
    );
  });
}

export default app;
