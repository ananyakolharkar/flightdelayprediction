import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { cn } from "@/lib/utils";

interface StatsDashboardProps {
  type?: "single" | "batch";
}

const singleFlightData = [
  { month: 'Jan', delay: 12, onTime: 88 },
  { month: 'Feb', delay: 19, onTime: 81 },
  { month: 'Mar', delay: 15, onTime: 85 },
  { month: 'Apr', delay: 8, onTime: 92 },
  { month: 'May', delay: 10, onTime: 90 },
  { month: 'Jun', delay: 25, onTime: 75 },
];

const batchFlightData = [
  { airline: 'AA', avgDelay: 45, flights: 120 },
  { airline: 'DL', avgDelay: 20, flights: 150 },
  { airline: 'UA', avgDelay: 35, flights: 110 },
  { airline: 'WN', avgDelay: 15, flights: 180 },
  { airline: 'B6', avgDelay: 55, flights: 90 },
];

export function StatsDashboard({ type = "single" }: StatsDashboardProps) {
  return (
    <div className="glass-panel p-6 rounded-xl tech-border h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-display font-semibold text-white">
          {type === "single" ? "Historical Route Performance" : "Fleet Analysis"}
        </h2>
        <select className="bg-transparent text-xs text-muted-foreground border border-white/10 rounded px-2 py-1">
          <option>Last 6 Months</option>
          <option>Last Year</option>
        </select>
      </div>
      
      <div className="flex-1 w-full min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          {type === "single" ? (
            <AreaChart
              data={singleFlightData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis 
                dataKey="month" 
                tick={{fill: '#94a3b8', fontSize: 12}} 
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                tick={{fill: '#94a3b8', fontSize: 12}} 
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                itemStyle={{ color: '#f8fafc' }}
              />
              <Area 
                type="monotone" 
                dataKey="onTime" 
                stackId="1" 
                stroke="#0ea5e9" 
                fill="#0ea5e9" 
                fillOpacity={0.2} 
                name="On Time %"
              />
              <Area 
                type="monotone" 
                dataKey="delay" 
                stackId="1" 
                stroke="#f43f5e" 
                fill="#f43f5e" 
                fillOpacity={0.2} 
                name="Delay %"
              />
            </AreaChart>
          ) : (
            <BarChart
              data={batchFlightData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis 
                dataKey="airline" 
                tick={{fill: '#94a3b8', fontSize: 12}} 
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                tick={{fill: '#94a3b8', fontSize: 12}} 
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                itemStyle={{ color: '#f8fafc' }}
              />
              <Legend />
              <Bar dataKey="avgDelay" name="Avg Delay (min)" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="flights" name="Total Flights" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10 text-center">
        <div>
          <span className="block text-2xl font-mono font-bold text-white">
            {type === "single" ? "84%" : "1.2k"}
          </span>
          <span className="text-xs text-muted-foreground uppercase">
            {type === "single" ? "Avg On-Time" : "Total Flights"}
          </span>
        </div>
        <div>
          <span className="block text-2xl font-mono font-bold text-white">
            {type === "single" ? "14m" : "32m"}
          </span>
          <span className="text-xs text-muted-foreground uppercase">Avg Delay</span>
        </div>
        <div>
          <span className="block text-2xl font-mono font-bold text-white">98%</span>
          <span className="text-xs text-muted-foreground uppercase">Data Coverage</span>
        </div>
      </div>
    </div>
  );
}
