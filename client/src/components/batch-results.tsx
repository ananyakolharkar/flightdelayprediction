import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle2, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const mockBatchData = [
  { id: "FL-2049", airline: "Delta", origin: "JFK", dest: "LHR", date: "2025-11-28", prob: 85, risk: "Severe" },
  { id: "FL-9321", airline: "United", origin: "SFO", dest: "NRT", date: "2025-11-28", prob: 12, risk: "Low" },
  { id: "FL-1022", airline: "AA", origin: "MIA", dest: "LAX", date: "2025-11-28", prob: 45, risk: "Moderate" },
  { id: "FL-5593", airline: "JetBlue", origin: "BOS", dest: "DCA", date: "2025-11-29", prob: 28, risk: "Low" },
  { id: "FL-8832", airline: "British", origin: "LHR", dest: "DXB", date: "2025-11-29", prob: 67, risk: "High" },
  { id: "FL-2291", airline: "Emirates", origin: "DXB", dest: "JFK", date: "2025-11-30", prob: 5, risk: "Low" },
  { id: "FL-1102", airline: "Lufthansa", origin: "FRA", dest: "MUC", date: "2025-11-30", prob: 92, risk: "Severe" },
];

export function BatchResults() {
  return (
    <div className="glass-panel p-6 rounded-xl tech-border h-full flex flex-col">
      <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-display font-semibold text-white">Batch Analysis Results</h2>
          <p className="text-xs text-muted-foreground font-mono flex items-center gap-2 mt-1">
            <CheckCircle2 className="w-3 h-3 text-green-400" />
            PROCESSED 7/7 RECORDS
          </p>
        </div>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 font-mono">
          Completed
        </Badge>
      </div>

      <div className="relative overflow-x-auto flex-1">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-mono text-xs uppercase">Flight ID</TableHead>
              <TableHead className="text-muted-foreground font-mono text-xs uppercase">Route</TableHead>
              <TableHead className="text-muted-foreground font-mono text-xs uppercase">Date</TableHead>
              <TableHead className="text-muted-foreground font-mono text-xs uppercase text-right">Delay Prob.</TableHead>
              <TableHead className="text-muted-foreground font-mono text-xs uppercase text-right">Risk Level</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockBatchData.map((row) => (
              <TableRow key={row.id} className="border-white/5 hover:bg-white/5 transition-colors">
                <TableCell className="font-mono text-white font-medium">{row.id}</TableCell>
                <TableCell className="text-muted-foreground">
                  <span className="text-white">{row.origin}</span>
                  <span className="mx-2 text-muted-foreground/50">→</span>
                  <span className="text-white">{row.dest}</span>
                </TableCell>
                <TableCell className="text-muted-foreground text-xs">{row.date}</TableCell>
                <TableCell className="text-right font-mono font-bold text-white">
                  {row.prob}%
                </TableCell>
                <TableCell className="text-right">
                  <Badge 
                    className={cn(
                      "font-mono text-[10px] uppercase border-0",
                      row.risk === "Low" && "bg-green-500/20 text-green-400",
                      row.risk === "Moderate" && "bg-yellow-500/20 text-yellow-400",
                      row.risk === "High" && "bg-orange-500/20 text-orange-400",
                      row.risk === "Severe" && "bg-red-500/20 text-red-400",
                    )}
                  >
                    {row.risk}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
