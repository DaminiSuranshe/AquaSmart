import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface ImpactCardProps {
  title: string;
  value: string;
  unit?: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
}

export function ImpactCard({ 
  title, 
  value, 
  unit, 
  icon: Icon, 
  color, 
  bgColor,
  trend 
}: ImpactCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`${bgColor} p-4 rounded-xl`}>
          <Icon className="w-7 h-7" style={{ color }} />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-sm ${
            trend.direction === 'up' ? 'text-[#10b981]' : 'text-red-500'
          }`}>
            <span>{trend.direction === 'up' ? '↑' : '↓'}</span>
            <span>{trend.value}%</span>
          </div>
        )}
      </div>

      <h3 className="text-sm text-[#64748b] mb-2">{title}</h3>
      <div className="flex items-baseline gap-2">
        <motion.span
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-4xl md:text-5xl text-[#333333]"
        >
          {value}
        </motion.span>
        {unit && <span className="text-xl text-[#64748b]">{unit}</span>}
      </div>
    </motion.div>
  );
}
