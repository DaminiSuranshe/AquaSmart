import { Calendar } from 'lucide-react';

interface AnalyticsHeaderProps {
  timeRange: 'day' | 'week' | 'month';
  setTimeRange: (range: 'day' | 'week' | 'month') => void;
}

export function AnalyticsHeader({ timeRange, setTimeRange }: AnalyticsHeaderProps) {
  const ranges = [
    { id: 'day' as const, label: 'Day' },
    { id: 'week' as const, label: 'Week' },
    { id: 'month' as const, label: 'Month' },
  ];

  return (
    <div className="bg-gradient-to-br from-[#10b981] to-[#0ea5e9] rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-8 h-8 text-white" />
            <h1 className="text-3xl md:text-4xl text-white">Field Analytics</h1>
          </div>
          <p className="text-white/80">Data-driven insights for optimal irrigation</p>
        </div>

        {/* Time Range Toggle */}
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-1 flex gap-1">
          {ranges.map((range) => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`
                px-6 py-2 rounded-lg transition-all duration-300 text-sm
                ${timeRange === range.id
                  ? 'bg-white text-[#10b981] shadow-lg'
                  : 'text-white hover:bg-white/10'
                }
              `}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
