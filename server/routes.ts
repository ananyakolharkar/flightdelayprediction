import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { spawn } from "child_process";
import path from "path";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // API route for single flight prediction using PySpark
  app.post("/api/predict", async (req, res) => {
    try {
      const { airline, flightNumber, origin, destination, date, time } = req.body;
      
      // Validate input
      if (!airline || !origin || !destination || !date || !time) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      
      // Call Python script with PySpark
      const pythonScript = path.join(__dirname, "..", "server", "spark_predictor.py");
      const inputData = JSON.stringify({
        airline,
        origin,
        destination,
        date,
        time
      });
      
      const python = spawn("python3", [pythonScript, inputData]);
      
      let output = "";
      let errorOutput = "";
      
      python.stdout.on("data", (data) => {
        output += data.toString();
      });
      
      python.stderr.on("data", (data) => {
        errorOutput += data.toString();
      });
      
      python.on("close", (code) => {
        if (code !== 0) {
          console.error("Python error:", errorOutput);
          return res.status(500).json({ 
            error: "Prediction failed", 
            details: errorOutput 
          });
        }
        
        try {
          const result = JSON.parse(output);
          res.json(result);
        } catch (e) {
          console.error("Parse error:", e);
          res.status(500).json({ error: "Failed to parse prediction result" });
        }
      });
      
    } catch (error: any) {
      console.error("Prediction error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  
  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", spark: "connected" });
  });

  return httpServer;
}
