import { CheckCircle, Loader2, Droplets } from 'lucide-react';
import { motion } from 'motion/react';

interface RecheckVisualizationProps {
  stage: 'irrigating' | 'analyzing' | 'finalizing' | 'complete';
}

export function RecheckVisualization({ stage }: RecheckVisualizationProps) {
  const stages = [
    { 
      id: 'irrigating', 
      label: 'Irrigating', 
      icon: Droplets,
      description: 'Watering in progress'
    },
    { 
      id: 'analyzing', 
      label: 'Analyzing Soil Absorption', 
      icon: Loader2,
      description: 'Monitoring moisture levels'
    },
    { 
      id: 'finalizing', 
      label: 'Finalizing', 
      icon: CheckCircle,
      description: 'Completing cycle'
    },
  ];

  const getStageIndex = (stageId: string) => {
    return stages.findIndex(s => s.id === stageId);
  };

  const currentStageIndex = getStageIndex(stage);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
      <h2 className="text-xl text-[#333333] mb-6">Recheck Logic Visualization</h2>
      
      <div className="space-y-6">
        {stages.map((stageItem, index) => {
          const Icon = stageItem.icon;
          const isActive = index === currentStageIndex;
          const isComplete = index < currentStageIndex || stage === 'complete';
          
          return (
            <div key={stageItem.id} className="flex items-center gap-4">
              {/* Stage Icon */}
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ 
                  scale: isActive ? 1.1 : 1,
                  backgroundColor: isComplete 
                    ? '#10b981' 
                    : isActive 
                    ? '#0ea5e9' 
                    : '#e5e7eb'
                }}
                transition={{ duration: 0.3 }}
                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
              >
                <Icon 
                  className={`w-6 h-6 ${
                    isComplete || isActive ? 'text-white' : 'text-gray-400'
                  } ${isActive && stageItem.id === 'analyzing' ? 'animate-spin' : ''}`}
                />
              </motion.div>

              {/* Stage Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className={`text-sm ${
                    isActive ? 'text-[#0ea5e9]' : 'text-[#333333]'
                  }`}>
                    {stageItem.label}
                  </h3>
                  {isComplete && (
                    <CheckCircle className="w-4 h-4 text-[#10b981]" />
                  )}
                </div>
                <p className="text-xs text-[#64748b] mt-1">{stageItem.description}</p>

                {/* Progress Bar */}
                {isActive && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3, ease: "linear" }}
                    className="mt-2 h-1 bg-gradient-to-r from-[#0ea5e9] to-[#10b981] rounded-full"
                  />
                )}
                {isComplete && (
                  <div className="mt-2 h-1 bg-[#10b981] rounded-full" />
                )}
              </div>

              {/* Connector Line */}
              {index < stages.length - 1 && (
                <div 
                  className={`absolute left-11 w-0.5 h-6 mt-16 ${
                    isComplete ? 'bg-[#10b981]' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {stage === 'complete' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 p-4 bg-gradient-to-r from-[#10b981] to-[#0ea5e9] rounded-xl text-white text-center"
        >
          <CheckCircle className="w-8 h-8 mx-auto mb-2" />
          <p>Irrigation cycle completed successfully!</p>
        </motion.div>
      )}
    </div>
  );
}
