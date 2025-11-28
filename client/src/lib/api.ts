import { type PredictionInput, type PredictionResult } from "./mock-prediction";

export async function predictDelay(input: PredictionInput): Promise<PredictionResult> {
  const response = await fetch("/api/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      airline: input.airline,
      flightNumber: input.flightNumber,
      origin: input.origin,
      destination: input.destination,
      date: input.date.toISOString().split('T')[0], // Format as YYYY-MM-DD
      time: input.time,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Prediction failed");
  }

  return response.json();
}
