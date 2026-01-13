import { Droplet, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface WaterBudgetProps {
  traditionalUsage: number;
  optimizedUsage: number;
  savedLiters: number;
  efficiencyPercent: number;
}

export function WaterBudget({ 
  traditionalUsage, 
  optimizedUsage, 
  savedLiters, 
  efficiencyPercent 
}: WaterBudgetProps) {
  const chartData = [
    { name: 'Traditional', value: traditionalUsage, color: '#64748b' },
    { name: 'Smart Optimized', value: optimizedUsage, color: '#10b981' },
  ];

  const circumference = 2 * Math.PI * 60;
  const progress = (efficiencyPercent / 100) * circumference;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-100 rounded-xl">
          <Droplet className="w-6 h-6 text-[#0ea5e9]" />
        </div>
        <div>
          <h2 className="text-xl text-[#333333]">Water Budget Summary</h2>
          <p className="text-sm text-[#64748b]">Monthly comparison</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Circular Progress */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-40 h-40">
            <svg className="transform -rotate-90" width="160" height="160">
              {/* Background circle */}
              <circle
                cx="80"
                cy="80"
                r="60"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="12"
              />
              {/* Progress circle */}
              <circle
                cx="80"
                cy="80"
                r="60"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - progress}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl text-[#333333]">{efficiencyPercent}%</span>
              <span className="text-sm text-[#64748b]">Efficiency</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[#10b981]">
            <TrendingDown className="w-5 h-5" />
            <span className="text-lg">{savedLiters}L Saved</span>
          </div>
        </div>

        {/* Bar Chart */}
        <div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#64748b', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis 
                tick={{ fill: '#64748b', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
                label={{ value: 'Liters', angle: -90, position: 'insideLeft', fill: '#64748b' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#64748b]">Traditional System</span>
              <span className="text-[#333333]">{traditionalUsage}L</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#64748b]">Smart Optimized</span>
              <span className="text-[#10b981]">{optimizedUsage}L</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
