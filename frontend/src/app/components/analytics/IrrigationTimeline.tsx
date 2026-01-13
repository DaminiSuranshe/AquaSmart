import { CheckCircle, Droplet } from 'lucide-react';
import { motion } from 'motion/react';

interface IrrigationEvent {
  id: string;
  startTime: string;
  endTime: string;
  duration: number; // in minutes
  waterUsed: number; // in liters
  recheckPassed: boolean;
  position: number; // percentage position on timeline (0-100)
  width: number; // percentage width on timeline
}

interface IrrigationTimelineProps {
  events: IrrigationEvent[];
  timeRange: 'day' | 'week' | 'month';
}

export function IrrigationTimeline({ events, timeRange }: IrrigationTimelineProps) {
  const getTimeLabel = () => {
    if (timeRange === 'day') return '24 Hours';
    if (timeRange === 'week') return '7 Days';
    return '30 Days';
  };

  const totalWaterUsed = events.reduce((sum, event) => sum + event.waterUsed, 0);
  const totalDuration = events.reduce((sum, event) => sum + event.duration, 0);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl text-[#333333] mb-1">Irrigation Activity Timeline</h2>
          <p className="text-sm text-[#64748b]">Pump operations and recheck validation</p>
        </div>
        <div className="bg-gradient-to-r from-[#10b981] to-[#0ea5e9] text-white px-4 py-2 rounded-xl text-sm">
          {getTimeLabel()}
        </div>
      </div>

      {/* Timeline Container */}
      <div className="relative">
        {/* Time Labels */}
        <div className="flex justify-between text-xs text-[#64748b] mb-3">
          <span>Start</span>
          <span>Mid</span>
          <span>End</span>
        </div>

        {/* Timeline Track */}
        <div className="relative h-20 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 rounded-xl border border-gray-200 mb-6">
          {/* Grid Lines */}
          <div className="absolute inset-0 flex">
            {[0, 25, 50, 75, 100].map((pos) => (
              <div
                key={pos}
                className="absolute top-0 bottom-0 w-px bg-gray-200"
                style={{ left: `${pos}%` }}
              />
            ))}
          </div>

          {/* Irrigation Events */}
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="absolute top-2 bottom-2 group cursor-pointer"
              style={{
                left: `${event.position}%`,
                width: `${event.width}%`,
              }}
            >
              {/* Event Block */}
              <div className="relative h-full bg-gradient-to-r from-[#10b981] to-[#0ea5e9] rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-center">
                <Droplet className="w-4 h-4 text-white" />
                
                {/* Recheck Checkmark */}
                {event.recheckPassed && (
                  <div className="absolute -right-2 -top-2 bg-white rounded-full p-1 shadow-lg border-2 border-[#10b981]">
                    <CheckCircle className="w-4 h-4 text-[#10b981]" />
                  </div>
                )}

                {/* Tooltip */}
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                  <div className="bg-[#333333] text-white text-xs rounded-lg p-3 whitespace-nowrap shadow-xl">
                    <div className="mb-1">{event.startTime} - {event.endTime}</div>
                    <div className="text-[#10b981]">Duration: {event.duration} min</div>
                    <div className="text-[#0ea5e9]">Water: {event.waterUsed}L</div>
                    {event.recheckPassed && (
                      <div className="text-green-300 mt-1">✓ Recheck Passed</div>
                    )}
                    {/* Arrow */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[#333333]"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-3 bg-gradient-to-r from-[#10b981] to-[#0ea5e9] rounded"></div>
            <span className="text-[#64748b]">Pump Active</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#10b981]" />
            <span className="text-[#64748b]">Recheck Completed</span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-[#64748b]">Total Events:</span>
            <span className="text-[#333333]">{events.length}</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Droplet className="w-4 h-4 text-[#0ea5e9]" />
            <span className="text-xs text-[#64748b]">Total Water Used</span>
          </div>
          <div className="text-2xl text-[#0ea5e9]">{totalWaterUsed}L</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-[#10b981]" />
            <span className="text-xs text-[#64748b]">Successful Cycles</span>
          </div>
          <div className="text-2xl text-[#10b981]">{events.filter(e => e.recheckPassed).length}</div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-4 h-4 rounded-full bg-purple-500"></div>
            <span className="text-xs text-[#64748b]">Total Runtime</span>
          </div>
          <div className="text-2xl text-purple-600">{totalDuration} min</div>
        </div>
      </div>
    </div>
  );
}
