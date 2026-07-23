// Main responsibilities in this file:
// Handles Express setup.
// Handles CORS.
// Handles JSON parsing.
// Handles routes.
// Handles error handling.
// Handles server startup.
import express from "express";
import cors from "cors";
import { CORS_ORIGIN, JWT_SECRET, PORT, auth, ensureSchema } from "./core.js";
import publicRoutes from "./routes/public.routes.js";
import accountRoutes from "./routes/account.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import fileRecordRoutes from "./routes/file-records.routes.js";
import managementRoutes from "./routes/management.routes.js";
import requestRoutes from "./routes/requests.routes.js";

// Configure middleware first, then public and JWT-protected route groups.
const app = express();
// Create the API application before registering middleware.
app.use(
  cors({
    origin: CORS_ORIGIN.split(",").map((value) => value.trim()),
    credentials: false,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use("/api", publicRoutes);
// Public routes are available before token authentication.
app.use("/api", auth);
// Every route below this line requires a valid login token.
app.use("/api", accountRoutes);
app.use("/api", dashboardRoutes);
app.use("/api", fileRecordRoutes);
app.use("/api", managementRoutes);
app.use("/api", requestRoutes);
app.use((error, _req, res, _next) => {
  // Return one safe response for unexpected route errors.
  console.error(error);
  res.status(500).json({ message: "Unexpected server error." });
});

// Start accepting requests only after required tracking tables are available.
ensureSchema()
  // Prepare required database objects before accepting requests.
  .then(() => {
    app.listen(PORT, () => {
      console.log(`ROC File Tracking API running at http://localhost:${PORT}`);
      if (JWT_SECRET === "roc-local-development-change-me")
        console.warn(
          "Warning: change JWT_SECRET in server/.env before production use.",
        );
    });
  })
  .catch((error) => {
    console.error("Database startup failed:", error.message);
    process.exit(1);
  });
