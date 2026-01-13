import { Droplet, Power } from 'lucide-react';
import { motion } from 'motion/react';

interface IrrigationStatusProps {
  isPumpOn: boolean;
  reason: string;
  override?: {
    type: 'temperature' | 'light' | 'both';
    message: string;
  };
}

export function IrrigationStatus({ isPumpOn, reason, override }: IrrigationStatusProps) {
  const overrideColors = {
    temperature: 'bg-red-50 border-red-300 text-red-700',
    light: 'bg-amber-50 border-amber-300 text-amber-700',
    both: 'bg-orange-50 border-orange-300 text-orange-700'
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl ${isPumpOn ? 'bg-blue-100' : 'bg-gray-100'}`}>
            <Droplet className={`w-6 h-6 ${isPumpOn ? 'text-[#0ea5e9]' : 'text-gray-400'}`} />
          </div>
          <div>
            <h2 className="text-xl text-[#333333]">Smart Irrigation Status</h2>
            <p className="text-sm text-[#64748b]">Real-time pump control</p>
          </div>
        </div>

        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl ${
            isPumpOn 
              ? 'bg-gradient-to-r from-[#0ea5e9] to-[#10b981] text-white shadow-lg' 
              : 'bg-gray-200 text-[#64748b]'
          }`}
        >
          <Power className="w-5 h-5" />
          <span className="text-lg">
            {isPumpOn ? 'PUMP ON' : 'PUMP OFF'}
          </span>
        </motion.div>
      </div>

      {/* Reason Display */}
      <div className="bg-white/70 backdrop-blur-sm rounded-xl p-5 border border-gray-200">
        <div className="flex items-start gap-3">
          <div className={`w-1 h-full rounded-full ${isPumpOn ? 'bg-[#0ea5e9]' : 'bg-gray-400'}`}></div>
          <div>
            <h3 className="text-sm text-[#64748b] mb-1">Current Status</h3>
            <p className="text-[#333333]">{reason}</p>
          </div>
        </div>
      </div>

      {/* Environment Override Alert */}
      {override && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-4 p-4 rounded-xl border-2 ${overrideColors[override.type]}`}
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-current animate-pulse"></div>
            <span>Environment Safety Guard Active</span>
          </div>
          <p className="text-sm mt-2">{override.message}</p>
        </motion.div>
      )}
    </div>
  );
}
