import { 
  ComposedChart, 
  Area, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend 
} from 'recharts';
import { TrendingUp } from 'lucide-react';

interface DataPoint {
  time: string;
  moisture: number;
  temperature: number;
}

interface EnvironmentalCorrelationProps {
  data: DataPoint[];
  timeRange: 'day' | 'week' | 'month';
}

export function EnvironmentalCorrelation({ data, timeRange }: EnvironmentalCorrelationProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const temp = payload.find((p: any) => p.dataKey === 'temperature')?.value;
      const moisture = payload.find((p: any) => p.dataKey === 'moisture')?.value;
      
      return (
        <div className="bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-xl">
          <p className="text-sm text-[#333333] mb-2">{payload[0].payload.time}</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#0ea5e9] rounded-full"></div>
              <span className="text-sm text-[#64748b]">Moisture:</span>
              <span className="text-sm text-[#333333]">{moisture}%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#f59e0b] rounded-full"></div>
              <span className="text-sm text-[#64748b]">Temperature:</span>
              <span className="text-sm text-[#333333]">{temp}°C</span>
            </div>
          </div>
          {temp > 30 && moisture < 50 && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="text-xs text-amber-600">
                ⚠️ High temp ({temp}°C) → Moisture drop detected
              </p>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl text-[#333333] mb-1">Environmental Correlation</h2>
          <p className="text-sm text-[#64748b]">Moisture and temperature relationship</p>
        </div>
        <div className="flex items-center gap-2 text-[#10b981]">
          <TrendingUp className="w-5 h-5" />
          <span className="text-sm">Smart Insights</span>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="time" 
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <YAxis 
              yAxisId="left"
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
              label={{ value: 'Moisture (%)', angle: -90, position: 'insideLeft', fill: '#0ea5e9' }}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
              label={{ value: 'Temperature (°C)', angle: 90, position: 'insideRight', fill: '#f59e0b' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="moisture"
              stroke="#0ea5e9"
              strokeWidth={3}
              fill="url(#moistureGradient)"
              name="Soil Moisture (%)"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="temperature"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#f59e0b', r: 4 }}
              name="Temperature (°C)"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Insights */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <div className="text-xs text-[#64748b] mb-1">Correlation Index</div>
          <div className="text-2xl text-[#0ea5e9]">-0.73</div>
          <div className="text-xs text-[#64748b] mt-1">Strong inverse correlation</div>
        </div>
        <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
          <div className="text-xs text-[#64748b] mb-1">Peak Temperature</div>
          <div className="text-2xl text-[#f59e0b]">32°C</div>
          <div className="text-xs text-[#64748b] mt-1">At 2:00 PM</div>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border border-green-200">
          <div className="text-xs text-[#64748b] mb-1">Optimal Window</div>
          <div className="text-2xl text-[#10b981]">6-9 AM</div>
          <div className="text-xs text-[#64748b] mt-1">Best irrigation time</div>
        </div>
      </div>
    </div>
  );
}
