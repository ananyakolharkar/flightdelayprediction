import { useState } from "react";
import { Activity, CloudRain, Wind, Radio, Database, Plane, TrendingUp, Zap } from "lucide-react";
import { FlightForm } from "@/components/flight-form";
import { PredictionResultCard } from "@/components/prediction-result";
import { StatsDashboard } from "@/components/stats-dashboard";
import { DatasetUpload } from "@/components/dataset-upload";
import { BatchResults } from "@/components/batch-results";
import { SparkMonitor } from "@/components/spark-monitor";
import { mockPredictDelay, type PredictionInput, type PredictionResult } from "@/lib/mock-prediction";
import bgImage from "@assets/generated_images/dark_blue_digital_aviation_map_background_with_data_lines.png";
import { Button } from "@/components/ui/button";

type Mode = "single" | "batch" | "system";

export default function Dashboard() {
  const [mode, setMode] = useState<Mode>("single");
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [batchUploaded, setBatchUploaded] = useState(false);

  const handlePredict = async (data: PredictionInput) => {
    setIsLoading(true);
    try {
      const result = await mockPredictDelay(data);
      setPrediction(result);
    } catch (error) {
      console.error("Prediction failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBatchUpload = () => {
    setBatchUploaded(true);
  };

  return (
    <div className="min-h-screen w-full text-foreground relative overflow-x-hidden">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0">
        <img 
          src={bgImage} 
          alt="Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background/90" />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-white/10 pb-6 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
              <Activity className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold text-white tracking-tight">SkyCast <span className="text-primary">Analytics</span></h1>
              <p className="text-muted-foreground font-mono text-sm">Flight Delay Prediction Engine v2.4</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="bg-white/5 p-1 rounded-lg border border-white/10 flex items-center">
               <Button 
                 variant="ghost" 
                 size="sm" 
                 onClick={() => setMode("single")}
                 className={`gap-2 font-mono text-xs h-8 ${mode === "single" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "text-muted-foreground hover:text-white"}`}
               >
                 <Plane className="w-4 h-4" />
                 SINGLE FLIGHT
               </Button>
               <Button 
                 variant="ghost" 
                 size="sm" 
                 onClick={() => setMode("batch")}
                 className={`gap-2 font-mono text-xs h-8 ${mode === "batch" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "text-muted-foreground hover:text-white"}`}
               >
                 <Database className="w-4 h-4" />
                 BATCH DATASET
               </Button>
               <Button 
                 variant="ghost" 
                 size="sm" 
                 onClick={() => setMode("system")}
                 className={`gap-2 font-mono text-xs h-8 ${mode === "system" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "text-muted-foreground hover:text-white"}`}
               >
                 <Zap className="w-4 h-4" />
                 SPARK CLUSTER
               </Button>
             </div>
          </div>
        </header>

        {/* Main Grid */}
        {mode === "system" ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-[600px]">
            <SparkMonitor />
          </div>
        ) : mode === "single" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Left Column: Input Form (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              <section>
                <h3 className="text-sm font-mono text-primary uppercase tracking-widest mb-4">01. Flight Data Input</h3>
                <FlightForm onSubmit={handlePredict} isLoading={isLoading} />
              </section>

              <section className="hidden lg:block">
                <div className="glass-panel p-6 rounded-xl border border-white/5">
                  <h4 className="text-sm font-display text-white mb-2">Model Architecture</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Powered by Apache Spark streaming analytics. Utilizing Random Forest classification on 10M+ historical flight records combined with real-time weather API streams.
                  </p>
                </div>
              </section>
            </div>

            {/* Middle Column: Prediction Result (4 cols) */}
            <div className="lg:col-span-4">
              <h3 className="text-sm font-mono text-primary uppercase tracking-widest mb-4">02. Live Analysis</h3>
              <div className="h-full min-h-[400px]">
                <PredictionResultCard result={prediction} />
              </div>
            </div>

            {/* Right Column: Stats (4 cols) */}
            <div className="lg:col-span-4">
              <h3 className="text-sm font-mono text-primary uppercase tracking-widest mb-4">03. Route Intelligence</h3>
              <div className="h-full min-h-[400px]">
                {prediction ? (
                  <StatsDashboard />
                ) : (
                  <div className="glass-panel p-8 rounded-xl tech-border h-full flex flex-col items-center justify-center text-center opacity-50">
                    <TrendingUp className="w-16 h-16 text-muted-foreground mb-4 opacity-20" />
                    <h3 className="text-lg font-display text-muted-foreground">Awaiting Analysis</h3>
                    <p className="text-sm text-muted-foreground/60 max-w-[200px] mt-2">
                      Run a prediction to generate historical performance graphs for this route.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="lg:col-span-4 space-y-8">
              <section>
                <h3 className="text-sm font-mono text-primary uppercase tracking-widest mb-4">01. Dataset Ingestion</h3>
                <div className="h-[500px]">
                  <DatasetUpload onUploadComplete={handleBatchUpload} />
                </div>
              </section>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                <section className="h-full flex flex-col">
                   <h3 className="text-sm font-mono text-primary uppercase tracking-widest mb-4">02. Batch Analysis Output</h3>
                   <div className="flex-1 min-h-[400px]">
                     {batchUploaded ? (
                       <BatchResults />
                     ) : (
                       <div className="glass-panel p-8 rounded-xl tech-border h-full flex flex-col items-center justify-center text-center opacity-50">
                         <Database className="w-16 h-16 text-muted-foreground mb-4 opacity-20" />
                         <h3 className="text-lg font-display text-muted-foreground">No Data Loaded</h3>
                         <p className="text-sm text-muted-foreground/60 max-w-[200px] mt-2">
                           Upload a CSV or JSON dataset to view batch analysis results.
                         </p>
                       </div>
                     )}
                   </div>
                </section>

                <section className="h-full flex flex-col">
                  <h3 className="text-sm font-mono text-primary uppercase tracking-widest mb-4">03. Fleet Analytics</h3>
                  <div className="flex-1 min-h-[400px]">
                    {batchUploaded ? (
                      <StatsDashboard type="batch" />
                    ) : (
                      <div className="glass-panel p-8 rounded-xl tech-border h-full flex flex-col items-center justify-center text-center opacity-50">
                        <Activity className="w-16 h-16 text-muted-foreground mb-4 opacity-20" />
                        <h3 className="text-lg font-display text-muted-foreground">Waiting for Data</h3>
                        <p className="text-sm text-muted-foreground/60 max-w-[200px] mt-2">
                          Dataset analytics will appear here after processing.
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            </div>
          </div>
        )}

        <footer className="mt-20 text-center border-t border-white/5 pt-8">
          <div className="flex justify-center gap-6 text-sm font-mono text-muted-foreground mb-4">
            <div className="flex items-center gap-2">
              <CloudRain className="w-4 h-4" />
              <span>NY: Rain 12°C</span>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4" />
              <span>Wind: 12kt NW</span>
            </div>
            <div className="flex items-center gap-2 text-green-400">
              <Radio className="w-4 h-4 animate-pulse" />
              <span>System Online</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground font-mono opacity-50">
            SYSTEM STATUS: OPERATIONAL | LATENCY: 42MS | SPARK CLUSTER: CONNECTED
          </p>
        </footer>
      </div>
    </div>
  );
}
