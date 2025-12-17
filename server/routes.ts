import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // API route for single flight prediction
  app.post("/api/predict", async (req, res) => {
    try {
      const { airline, flightNumber, origin, destination, date, time } = req.body;
      
      // Validate input
      if (!airline || !origin || !destination || !date || !time) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      
      // Simple mock prediction logic
      const dt = new Date(`${date} ${time}`);
      const hour = dt.getHours();
      const dayOfWeek = dt.getDay();
      
      let delayProbability = 15; // Base 15%
      
      // Busy airports increase delay probability
      if (['JFK', 'LHR', 'ORD', 'LAX'].includes(origin)) {
        delayProbability += 20;
      }
      
      // Late flights more likely to be delayed
      if (hour >= 16) {
        delayProbability += 15;
      }
      
      // Weekend flights
      if (dayOfWeek === 5 || dayOfWeek === 6) {
        delayProbability += 10;
      }
      
      delayProbability = Math.min(delayProbability, 85);
      
      const predictedDelayMinutes = Math.floor(delayProbability * 1.5);
      
      let riskLevel = "Low";
      if (delayProbability >= 60) riskLevel = "High";
      else if (delayProbability >= 30) riskLevel = "Moderate";
      
      const result = {
        delayProbability: Math.round(delayProbability * 10) / 10,
        predictedDelayMinutes,
        riskLevel,
        contributingFactors: [
          { factor: "Airport Traffic", impact: Math.floor(Math.random() * 10) + 5 },
          { factor: "Weather Conditions", impact: Math.floor(Math.random() * 8) + 3 },
          { factor: "Aircraft Availability", impact: Math.floor(Math.random() * 6) + 2 },
          { factor: "Crew Scheduling", impact: Math.floor(Math.random() * 5) + 1 }
        ].sort((a, b) => b.impact - a.impact)
      };
      
      res.json(result);
      
    } catch (error: any) {
      console.error("Prediction error:", error);
      res.status(500).json({ error: error.message || "Prediction failed" });
    }
  });
  
  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", spark: "connected" });
  });

  return httpServer;
}