// Main server entry point for the Jharkhand Tourism Portal
// Sets up Express application with middleware, routes, and development/production handling

import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes"; // API route registration
import { setupVite, serveStatic, log } from "./vite"; // Development and production utilities

// Initialize Express application
const app = express();

// Middleware for parsing JSON and URL-encoded request bodies
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: false })); // Parse URL-encoded bodies

// Custom logging middleware for API requests
// Captures request timing, method, path, status, and response data for monitoring
app.use((req, res, next) => {
  const start = Date.now(); // Record request start time
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  // Intercept res.json to capture response data for logging
  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  // Log API requests when response finishes
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) { // Only log API endpoints
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      // Truncate long log lines for readability
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine); // Output to configured logger
    }
  });

  next(); // Continue to next middleware
});

// Async IIFE to handle server setup and startup
(async () => {
  // Register API routes and get HTTP server instance
  const server = await registerRoutes(app);

  // Global error handling middleware
  // Catches any unhandled errors and returns standardized error responses
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err; // Re-throw for logging
  });

  // Setup based on environment
  // IMPORTANT: Vite setup must come AFTER route registration to avoid catch-all conflicts
  if (app.get("env") === "development") {
    await setupVite(app, server); // Development: Vite dev server with HMR
  } else {
    serveStatic(app); // Production: Serve built static files
  }

  // Server startup
  // ALWAYS use PORT environment variable - other ports are firewalled
  // Default to 10000 if not specified
  // This single port serves both API and client for the prototype
  const PORT = process.env.PORT || 10000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });

})();
