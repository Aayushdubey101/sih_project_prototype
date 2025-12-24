import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateTourismResponse, generateItinerary } from "./lib/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Chatbot endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, language = "en", chatHistory = [] } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const response = await generateTourismResponse(message, language, chatHistory);
      res.json(response);
    } catch (error) {
      console.error("Chat endpoint error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  // AI Itinerary generation endpoint
  app.post("/api/generate-itinerary", async (req, res) => {
    try {
      const { budget, duration, interests, travelers } = req.body;

      if (!budget || !duration) {
        return res.status(400).json({ error: "Budget and duration are required" });
      }

      const preferences = {
        budget,
        duration: parseInt(duration),
        interests: interests || [],
        travelers: parseInt(travelers) || 1
      };

      const itinerary = await generateItinerary(preferences);
      res.json(itinerary);
    } catch (error) {
      console.error("Itinerary generation error:", error);
      res.status(500).json({ error: "Failed to generate itinerary" });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "OK", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}
