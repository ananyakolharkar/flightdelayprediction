import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Server, 
  Cpu, 
  Zap, 
  Activity, 
  Database, 
  GitCommit, 
  CheckCircle2,
  Clock
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SparkNodeProps {
  id: string;
  role: "Driver" | "Executor";
  status: "active" | "idle" | "busy";
  cpu: number;
  memory: number;
}

function SparkNode({ id, role, status, cpu, memory }: SparkNodeProps) {
  return (
    <div className={cn(
      "p-4 rounded-xl border backdrop-blur-md transition-all duration-500",
      status === "busy" ? "bg-primary/10 border-primary/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]" : "bg-white/5 border-white/10"
    )}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Server className={cn("w-4 h-4", role === "Driver" ? "text-purple-400" : "text-blue-400")} />
          <span className="text-xs font-mono font-bold text-white">{role} {id}</span>
        </div>
        <div className={cn("w-2 h-2 rounded-full animate-pulse", status === "busy" ? "bg-green-400" : "bg-yellow-400")} />
      </div>
      
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-[10px] text-muted-foreground mb-1 font-mono">
            <span>CPU CORES</span>
            <span>{cpu}%</span>
          </div>
          <Progress value={cpu} className="h-1.5 bg-white/10" indicatorClassName={status === "busy" ? "bg-primary" : "bg-muted-foreground"} />
        </div>
        <div>
          <div className="flex justify-between text-[10px] text-muted-foreground mb-1 font-mono">
            <span>JVM HEAP</span>
            <span>{memory}%</span>
          </div>
          <Progress value={memory} className="h-1.5 bg-white/10" indicatorClassName={status === "busy" ? "bg-purple-500" : "bg-muted-foreground"} />
        </div>
      </div>
    </div>
  );
}

export function SparkMonitor() {
  const [nodes, setNodes] = useState<SparkNodeProps[]>([
    { id: "MASTER", role: "Driver", status: "active", cpu: 45, memory: 60 },
    { id: "W-01", role: "Executor", status: "idle", cpu: 12, memory: 30 },
    { id: "W-02", role: "Executor", status: "idle", cpu: 15, memory: 32 },
    { id: "W-03", role: "Executor", status: "idle", cpu: 8, memory: 28 },
  ]);

  const [activeJobs, setActiveJobs] = useState([
    { id: "JOB-921", stage: "ShuffleMapStage", progress: 100, status: "completed" },
    { id: "JOB-922", stage: "ResultTask", progress: 45, status: "running" },
  ]);

  // Simulate cluster activity
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => ({
        ...node,
        cpu: Math.min(100, Math.max(10, node.cpu + (Math.random() * 20 - 10))),
        memory: Math.min(100, Math.max(20, node.memory + (Math.random() * 10 - 5))),
        status: Math.random() > 0.3 ? "busy" : "idle"
      })));

      setActiveJobs(prev => prev.map(job => {
        if (job.status === "completed") return job;
        const newProgress = job.progress + Math.random() * 15;
        return {
          ...job,
          progress: Math.min(100, newProgress),
          status: newProgress >= 100 ? "completed" : "running"
        };
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel p-6 rounded-xl tech-border h-full flex flex-col">
      <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-500/10 rounded-lg">
            <Zap className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <h2 className="text-xl font-display font-semibold text-white">Apache Spark™ Cluster</h2>
            <p className="text-xs text-muted-foreground font-mono">v3.5.0 | DAG SCHEDULER ACTIVE</p>
          </div>
        </div>
        <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/20 font-mono animate-pulse">
          CONNECTED
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Left: Node Grid */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">Active Executors</h3>
          <div className="grid grid-cols-2 gap-4">
            {nodes.map(node => (
              <SparkNode key={node.id} {...node} />
            ))}
          </div>
          
          <div className="mt-6 bg-white/5 rounded-lg p-4 border border-white/10">
            <div className="flex items-center justify-between mb-2">
               <span className="text-xs font-mono text-muted-foreground uppercase">Throughput</span>
               <span className="text-xs font-mono text-white">4.2 GB/s</span>
            </div>
            <div className="h-20 flex items-end gap-1">
              {[...Array(40)].map((_, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-primary/40 rounded-t-sm transition-all duration-300"
                  style={{ height: `${Math.random() * 100}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Job Queue */}
        <div className="lg:col-span-1 border-l border-white/10 pl-6">
          <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">Job Queue</h3>
          <div className="space-y-4">
            {activeJobs.map(job => (
              <div key={job.id} className="bg-white/5 p-3 rounded-lg border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-white font-mono">{job.id}</span>
                  {job.status === "completed" ? (
                    <CheckCircle2 className="w-3 h-3 text-green-400" />
                  ) : (
                    <Activity className="w-3 h-3 text-primary animate-spin" />
                  )}
                </div>
                <div className="text-[10px] text-muted-foreground mb-2 font-mono">{job.stage}</div>
                <div className="space-y-1">
                  <Progress value={job.progress} className="h-1 bg-white/10" indicatorClassName={job.status === "completed" ? "bg-green-500" : "bg-primary"} />
                  <div className="flex justify-end">
                    <span className="text-[9px] text-muted-foreground font-mono">{Math.round(job.progress)}%</span>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="p-3 rounded-lg border border-dashed border-white/10 flex items-center justify-center gap-2 text-muted-foreground/50">
               <Clock className="w-4 h-4" />
               <span className="text-xs font-mono">Waiting for jobs...</span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
             <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Master</span>
                  <span className="text-white font-mono">spark://10.0.2.15:7077</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Uptime</span>
                  <span className="text-white font-mono">14d 02h 12m</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Total Cores</span>
                  <span className="text-white font-mono">128</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
