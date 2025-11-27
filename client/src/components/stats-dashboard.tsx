import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { month: 'Jan', delay: 12, onTime: 88 },
  { month: 'Feb', delay: 19, onTime: 81 },
  { month: 'Mar', delay: 15, onTime: 85 },
  { month: 'Apr', delay: 8, onTime: 92 },
  { month: 'May', delay: 10, onTime: 90 },
  { month: 'Jun', delay: 25, onTime: 75 },
];

export function StatsDashboard() {
  return (
    <div className="glass-panel p-6 rounded-xl tech-border h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-display font-semibold text-white">Historical Route Performance</h2>
        <select className="bg-transparent text-xs text-muted-foreground border border-white/10 rounded px-2 py-1">
          <option>Last 6 Months</option>
          <option>Last Year</option>
        </select>
      </div>
      
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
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
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10 text-center">
        <div>
          <span className="block text-2xl font-mono font-bold text-white">84%</span>
          <span className="text-xs text-muted-foreground uppercase">Avg On-Time</span>
        </div>
        <div>
          <span className="block text-2xl font-mono font-bold text-white">14m</span>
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
