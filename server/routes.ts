import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingEntries = await storage.getEntries();
  if (existingEntries.length === 0) {
    const today = new Date().toISOString().split('T')[0];
    
    await storage.createEntry({
      title: "My First Day",
      content: "Today I started my new journal. I feel excited about organizing my thoughts.",
      type: "daily",
      mood: "😊",
      entryDate: today,
    });
    
    await storage.createEntry({
      title: "Things I'm Grateful For",
      content: "1. The warm sun today\n2. A good cup of coffee\n3. My supportive friends",
      type: "gratitude",
      mood: "🙏",
      entryDate: today,
    });

    await storage.createEntry({
      title: "Manifestation Goals",
      content: "I am attracting positive energy and opportunities into my life.",
      type: "manifestation",
      mood: "✨",
      entryDate: today,
    });
    
    await storage.createEntry({
      title: "Doodles",
      content: "Just some random thoughts and scribbles...",
      type: "dotted",
      mood: "🎨",
      entryDate: today,
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed data on startup
  seedDatabase().catch(console.error);

  app.get(api.entries.list.path, async (req, res) => {
    try {
      // Parse query params if they exist, otherwise pass undefined
      const params = req.query ? {
        type: req.query.type as string | undefined,
        from: req.query.from as string | undefined,
        to: req.query.to as string | undefined
      } : undefined;
      
      const entries = await storage.getEntries(params);
      res.json(entries);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch entries" });
    }
  });

  app.get(api.entries.get.path, async (req, res) => {
    const entry = await storage.getEntry(Number(req.params.id));
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }
    res.json(entry);
  });

  app.post(api.entries.create.path, async (req, res) => {
    try {
      const input = api.entries.create.input.parse(req.body);
      const entry = await storage.createEntry(input);
      res.status(201).json(entry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.entries.update.path, async (req, res) => {
    try {
      const input = api.entries.update.input.parse(req.body);
      const entry = await storage.updateEntry(Number(req.params.id), input);
      if (!entry) {
        return res.status(404).json({ message: 'Entry not found' });
      }
      res.json(entry);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.entries.delete.path, async (req, res) => {
    await storage.deleteEntry(Number(req.params.id));
    res.status(204).send();
  });

  return httpServer;
}
