import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema, insertReviewSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all walkers
  app.get("/api/walkers", async (req, res) => {
    try {
      const { area } = req.query;
      
      let walkers;
      if (area && typeof area === 'string') {
        walkers = await storage.getWalkersByArea(area);
      } else {
        walkers = await storage.getAllWalkers();
      }
      
      res.json(walkers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch walkers" });
    }
  });

  // Get walker by ID
  app.get("/api/walkers/:id", async (req, res) => {
    try {
      const walkerId = parseInt(req.params.id);
      const walker = await storage.getWalkerWithUser(walkerId);
      
      if (!walker) {
        return res.status(404).json({ message: "Walker not found" });
      }
      
      res.json(walker);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch walker" });
    }
  });

  // Create booking
  app.post("/api/bookings", async (req, res) => {
    try {
      const bookingData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(bookingData);
      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid booking data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create booking" });
    }
  });

  // Get booking by ID
  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const bookingId = parseInt(req.params.id);
      const booking = await storage.getBookingWithDetails(bookingId);
      
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      
      res.json(booking);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch booking" });
    }
  });

  // Get bookings by user
  app.get("/api/bookings/user/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const bookings = await storage.getBookingsByUser(userId);
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  // Update booking status
  app.patch("/api/bookings/:id/status", async (req, res) => {
    try {
      const bookingId = parseInt(req.params.id);
      const { status } = req.body;
      
      if (!status || typeof status !== 'string') {
        return res.status(400).json({ message: "Status is required" });
      }
      
      await storage.updateBookingStatus(bookingId, status);
      res.json({ message: "Booking status updated successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to update booking status" });
    }
  });

  // Get all training tips
  app.get("/api/training-tips", async (req, res) => {
    try {
      const { category } = req.query;
      
      let tips;
      if (category && typeof category === 'string') {
        tips = await storage.getTrainingTipsByCategory(category);
      } else {
        tips = await storage.getAllTrainingTips();
      }
      
      res.json(tips);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch training tips" });
    }
  });

  // Get training tip by ID
  app.get("/api/training-tips/:id", async (req, res) => {
    try {
      const tipId = parseInt(req.params.id);
      const tip = await storage.getTrainingTip(tipId);
      
      if (!tip) {
        return res.status(404).json({ message: "Training tip not found" });
      }
      
      res.json(tip);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch training tip" });
    }
  });

  // Create review
  app.post("/api/reviews", async (req, res) => {
    try {
      const reviewData = insertReviewSchema.parse(req.body);
      const review = await storage.createReview(reviewData);
      res.status(201).json(review);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid review data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create review" });
    }
  });

  // Get reviews for a walker
  app.get("/api/reviews/walker/:walkerId", async (req, res) => {
    try {
      const walkerId = parseInt(req.params.walkerId);
      const reviews = await storage.getReviewsByWalker(walkerId);
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  // Search endpoint
  app.get("/api/search", async (req, res) => {
    try {
      const { location, date } = req.query;
      
      // For now, just return all walkers - in a real app, this would filter by location and availability
      const walkers = await storage.getAllWalkers();
      
      res.json({
        walkers,
        location: location || '',
        date: date || '',
        totalResults: walkers.length
      });
    } catch (error) {
      res.status(500).json({ message: "Search failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
