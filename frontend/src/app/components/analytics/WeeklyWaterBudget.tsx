import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  Cell
} from 'recharts';
import { Droplet } from 'lucide-react';

interface DayData {
  day: string;
  actual: number;
  traditional: number;
}

interface WeeklyWaterBudgetProps {
  data: DayData[];
  dailyLimit: number;
}

export function WeeklyWaterBudget({ data, dailyLimit }: WeeklyWaterBudgetProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const day = payload[0].payload.day;
      const actual = payload[0].payload.actual;
      const traditional = payload[0].payload.traditional;
      const saved = traditional - actual;
      
      return (
        <div className="bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-xl">
          <p className="text-sm text-[#333333] mb-2">{day}</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-[#64748b]">Smart Usage:</span>
              <span className="text-sm text-[#0ea5e9]">{actual}L</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-[#64748b]">Traditional:</span>
              <span className="text-sm text-[#94a3b8]">{traditional}L</span>
            </div>
            <div className="pt-2 border-t border-gray-200 flex items-center justify-between gap-4">
              <span className="text-sm text-[#64748b]">Saved:</span>
              <span className="text-sm text-[#10b981]">+{saved}L</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const totalActual = data.reduce((sum, day) => sum + day.actual, 0);
  const totalTraditional = data.reduce((sum, day) => sum + day.traditional, 0);
  const totalSaved = totalTraditional - totalActual;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl text-[#333333] mb-1">Weekly Water Budget</h2>
          <p className="text-sm text-[#64748b]">Smart vs Traditional comparison</p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-xl border border-green-200">
          <Droplet className="w-4 h-4 text-[#10b981]" />
          <span className="text-sm text-[#10b981]">-{totalSaved}L saved</span>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="day" 
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <YAxis 
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
              label={{ value: 'Liters', angle: -90, position: 'insideLeft', fill: '#64748b' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            
            {/* Daily Limit Reference Line */}
            <ReferenceLine 
              y={dailyLimit} 
              stroke="#ef4444" 
              strokeDasharray="5 5"
              strokeWidth={2}
              label={{ 
                value: 'Daily Limit', 
                position: 'right', 
                fill: '#ef4444',
                fontSize: 12
              }}
            />

            {/* Traditional Usage (Ghosted) */}
            <Bar 
              dataKey="traditional" 
              radius={[8, 8, 0, 0]}
              name="Traditional Usage"
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-traditional-${index}`} 
                  fill="#cbd5e1" 
                  opacity={0.4}
                  stroke="#94a3b8"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                />
              ))}
            </Bar>

            {/* Actual Usage (Solid) */}
            <Bar 
              dataKey="actual" 
              radius={[8, 8, 0, 0]}
              name="Smart Usage"
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-actual-${index}`} 
                  fill={entry.actual > dailyLimit ? '#ef4444' : '#0ea5e9'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 text-center">
          <div className="text-xs text-[#64748b] mb-1">Total Smart</div>
          <div className="text-2xl text-[#0ea5e9]">{totalActual}L</div>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-center">
          <div className="text-xs text-[#64748b] mb-1">Total Traditional</div>
          <div className="text-2xl text-[#64748b]">{totalTraditional}L</div>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border border-green-200 text-center">
          <div className="text-xs text-[#64748b] mb-1">Total Saved</div>
          <div className="text-2xl text-[#10b981]">{totalSaved}L</div>
        </div>
      </div>
    </div>
  );
}
