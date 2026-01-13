import { LucideIcon } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface SensorCardProps {
  title: string;
  value: number;
  unit: string;
  icon: LucideIcon;
  color: string;
  trend: number[];
  status: 'good' | 'warning' | 'danger';
  statusText: string;
}

export function SensorCard({ 
  title, 
  value, 
  unit, 
  icon: Icon, 
  color, 
  trend, 
  status,
  statusText 
}: SensorCardProps) {
  const statusColors = {
    good: 'bg-green-100 text-green-700 border-green-300',
    warning: 'bg-amber-100 text-amber-700 border-amber-300',
    danger: 'bg-red-100 text-red-700 border-red-300'
  };

  const iconBgColors = {
    good: 'bg-green-100',
    warning: 'bg-amber-100',
    danger: 'bg-red-100'
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className={`${iconBgColors[status]} p-3 rounded-xl`}>
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
        <span className={`px-3 py-1 rounded-full text-xs border ${statusColors[status]}`}>
          {statusText}
        </span>
      </div>

      <h3 className="text-[#64748b] text-sm mb-2">{title}</h3>
      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-3xl text-[#333333]">{value.toFixed(1)}</span>
        <span className="text-[#64748b]">{unit}</span>
      </div>

      {/* Micro Graph */}
      <div className="h-16 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trend.map((val, idx) => ({ value: val, index: idx }))}>
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={color} 
              strokeWidth={2} 
              dot={false}
              animationDuration={500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
