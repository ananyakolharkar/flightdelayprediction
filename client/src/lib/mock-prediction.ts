import { z } from "zod";

export const airlines = [
  { id: "AA", name: "American Airlines" },
  { id: "DL", name: "Delta Air Lines" },
  { id: "UA", name: "United Airlines" },
  { id: "WN", name: "Southwest Airlines" },
  { id: "B6", name: "JetBlue Airways" },
];

export const airports = [
  { id: "JFK", name: "New York (JFK)" },
  { id: "LHR", name: "London Heathrow (LHR)" },
  { id: "LAX", name: "Los Angeles (LAX)" },
  { id: "ORD", name: "Chicago O'Hare (ORD)" },
  { id: "DXB", name: "Dubai International (DXB)" },
  { id: "HND", name: "Tokyo Haneda (HND)" },
  { id: "CDG", name: "Paris Charles de Gaulle (CDG)" },
  { id: "AMS", name: "Amsterdam Schiphol (AMS)" },
];

export const predictionSchema = z.object({
  airline: z.string().min(1, "Airline is required"),
  flightNumber: z.string().min(1, "Flight number is required"),
  origin: z.string().min(1, "Origin is required"),
  destination: z.string().min(1, "Destination is required"),
  date: z.date({ required_error: "Date is required" }),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format (HH:MM)"),
});

export type PredictionInput = z.infer<typeof predictionSchema>;

export type PredictionResult = {
  delayProbability: number; // 0-100
  predictedDelayMinutes: number;
  riskLevel: "Low" | "Moderate" | "High" | "Severe";
  contributingFactors: { factor: string; impact: number }[];
};

export async function mockPredictDelay(input: PredictionInput): Promise<PredictionResult> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Deterministic-ish random based on flight number length
  const seed = input.flightNumber.length + input.airline.length;
  const random = (seed % 10) / 10; 
  
  // Basic logic for "demo" variety
  let probability = 15; // Base probability
  
  if (input.origin === "JFK" || input.origin === "LHR") probability += 20; // Busy airports
  if (input.time > "16:00") probability += 15; // Late flights
  
  // Add some randomness
  probability += Math.floor(Math.random() * 30);
  
  if (probability > 95) probability = 95;

  let riskLevel: PredictionResult["riskLevel"] = "Low";
  if (probability > 30) riskLevel = "Moderate";
  if (probability > 60) riskLevel = "High";
  if (probability > 80) riskLevel = "Severe";

  return {
    delayProbability: probability,
    predictedDelayMinutes: Math.floor(probability * 1.5), // Rough correlation
    riskLevel,
    contributingFactors: [
      { factor: "Weather Conditions (Origin)", impact: Math.floor(Math.random() * 10) + 1 },
      { factor: "Historical Route Traffic", impact: Math.floor(Math.random() * 10) + 1 },
      { factor: "Inbound Aircraft Delay", impact: Math.floor(Math.random() * 10) + 1 },
      { factor: "Carrier Performance", impact: Math.floor(Math.random() * 10) + 1 },
    ].sort((a, b) => b.impact - a.impact),
  };
}
