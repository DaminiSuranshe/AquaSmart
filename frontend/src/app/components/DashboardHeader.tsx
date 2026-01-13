import { Cloud, CloudRain, Sun, Wind } from 'lucide-react';
import { useEffect, useState } from 'react';

export function DashboardHeader() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-br from-[#10b981] to-[#0ea5e9] rounded-2xl p-6 md:p-8 text-white shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl mb-2">AquaSmart Dashboard</h1>
          <p className="text-white/80">
            {currentTime.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
          <p className="text-white/80 text-sm mt-1">
            {currentTime.toLocaleTimeString('en-US')}
          </p>
        </div>

        <div className="flex items-center gap-6">
          {/* Weather Info */}
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3">
            <Sun className="w-10 h-10" />
            <div>
              <div className="text-2xl">28°C</div>
              <div className="text-sm text-white/80">Sunny</div>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">System Healthy</span>
            </div>
            <div className="text-xs text-white/80 mt-1">All sensors active</div>
          </div>
        </div>
      </div>
    </div>
  );
}
