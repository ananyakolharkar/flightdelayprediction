import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, AlertCircle, Info } from "lucide-react";
import { PredictionResult } from "@/lib/mock-prediction";
import { cn } from "@/lib/utils";

interface PredictionResultCardProps {
  result: PredictionResult | null;
}

export function PredictionResultCard({ result }: PredictionResultCardProps) {
  if (!result) {
    return (
      <div className="glass-panel p-8 rounded-xl tech-border h-full flex flex-col items-center justify-center text-center opacity-50 min-h-[400px]">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
          <Info className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-display text-muted-foreground">Ready to Predict</h3>
        <p className="text-sm text-muted-foreground/60 max-w-[200px] mt-2">
          Enter flight details to run the Spark ML prediction model.
        </p>
      </div>
    );
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case "Low": return "text-green-400";
      case "Moderate": return "text-yellow-400";
      case "High": return "text-orange-500";
      case "Severe": return "text-red-500";
      default: return "text-white";
    }
  };

  const getRiskBg = (level: string) => {
    switch (level) {
      case "Low": return "bg-green-500/20 border-green-500/50";
      case "Moderate": return "bg-yellow-500/20 border-yellow-500/50";
      case "High": return "bg-orange-500/20 border-orange-500/50";
      case "Severe": return "bg-red-500/20 border-red-500/50";
      default: return "bg-white/10 border-white/20";
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 rounded-xl tech-border h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
        <h2 className="text-xl font-display font-semibold text-white">Prediction Analysis</h2>
        <div className={cn("px-3 py-1 rounded-full text-xs font-mono font-bold border uppercase", getRiskBg(result.riskLevel), getRiskColor(result.riskLevel))}>
          {result.riskLevel} Risk
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-6">
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Outer Ring */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              className="stroke-white/10"
              strokeWidth="12"
              fill="transparent"
            />
            <circle
              cx="96"
              cy="96"
              r="88"
              className={cn(getRiskColor(result.riskLevel))}
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 88}
              strokeDashoffset={2 * Math.PI * 88 * (1 - result.delayProbability / 100)}
              strokeLinecap="round"
            />
          </svg>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-mono font-bold text-white tracking-tighter">
              {result.delayProbability}%
            </span>
            <span className="text-xs text-muted-foreground uppercase tracking-widest mt-2">Probability</span>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white/5 p-4 rounded-lg border border-white/10">
             <span className="text-muted-foreground text-xs uppercase block mb-1">Est. Delay</span>
             <span className="text-2xl font-mono font-bold text-white">
               {result.delayProbability > 20 ? `~${result.predictedDelayMinutes}m` : "On Time"}
             </span>
           </div>
           <div className="bg-white/5 p-4 rounded-lg border border-white/10">
             <span className="text-muted-foreground text-xs uppercase block mb-1">Confidence</span>
             <span className="text-2xl font-mono font-bold text-primary">
               94.2%
             </span>
           </div>
        </div>

        <div className="space-y-2 mt-4">
          <h4 className="text-sm font-display text-muted-foreground uppercase tracking-wider mb-3">Key Contributing Factors</h4>
          {result.contributingFactors.map((factor, idx) => (
            <div key={idx} className="flex items-center justify-between text-sm">
              <span className="text-gray-300 flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-primary"></div>
                {factor.factor}
              </span>
              <span className="font-mono text-primary/80">+{factor.impact}%</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
