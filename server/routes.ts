import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { emailService } from "./emailService";
import { insertConsultationRequestSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // POST /api/consultations - Create a new consultation request
  app.post("/api/consultations", async (req, res) => {
    try {
      const validatedData = insertConsultationRequestSchema.parse(req.body);
      const consultation = await storage.createConsultationRequest(validatedData);
      
      // Send email notification asynchronously
      // We don't await this to avoid blocking the response, but we handle errors
      emailService.sendConsultationNotification(consultation).catch((error) => {
        console.error("Email notification failed, but consultation was saved:", error);
      });
      
      res.status(201).json(consultation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Validation failed", details: error.errors });
      } else {
        console.error("Error creating consultation request:", error);
        res.status(500).json({ error: "Failed to create consultation request" });
      }
    }
  });

  // GET /api/consultations - Get all consultation requests
  app.get("/api/consultations", async (req, res) => {
    try {
      const consultations = await storage.getConsultationRequests();
      res.json(consultations);
    } catch (error) {
      console.error("Error fetching consultation requests:", error);
      res.status(500).json({ error: "Failed to fetch consultation requests" });
    }
  });

  // GET /api/consultations/:id - Get a specific consultation request
  app.get("/api/consultations/:id", async (req, res) => {
    try {
      const consultation = await storage.getConsultationRequest(req.params.id);
      if (!consultation) {
        res.status(404).json({ error: "Consultation request not found" });
        return;
      }
      res.json(consultation);
    } catch (error) {
      console.error("Error fetching consultation request:", error);
      res.status(500).json({ error: "Failed to fetch consultation request" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
