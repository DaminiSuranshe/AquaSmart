import { useState } from 'react';
import { ArrowLeft, AlertTriangle, Sparkles, Info } from 'lucide-react';
import { motion } from 'motion/react';

interface CropThresholdSettingsProps {
  onBack?: () => void;
}

const cropDatabase = {
  Tomato: {
    loamySand: { min: 50, max: 80, fieldCapacity: 85, wiltingPoint: 35, rootDepth: 60 },
    clay: { min: 55, max: 85, fieldCapacity: 90, wiltingPoint: 40, rootDepth: 60 },
    sandy: { min: 45, max: 75, fieldCapacity: 75, wiltingPoint: 30, rootDepth: 60 },
  },
  Lettuce: {
    loamySand: { min: 60, max: 85, fieldCapacity: 88, wiltingPoint: 42, rootDepth: 30 },
    clay: { min: 65, max: 90, fieldCapacity: 92, wiltingPoint: 48, rootDepth: 30 },
    sandy: { min: 55, max: 80, fieldCapacity: 82, wiltingPoint: 38, rootDepth: 30 },
  },
  Pepper: {
    loamySand: { min: 48, max: 78, fieldCapacity: 83, wiltingPoint: 33, rootDepth: 50 },
    clay: { min: 52, max: 82, fieldCapacity: 88, wiltingPoint: 38, rootDepth: 50 },
    sandy: { min: 43, max: 73, fieldCapacity: 73, wiltingPoint: 28, rootDepth: 50 },
  },
  Cucumber: {
    loamySand: { min: 55, max: 82, fieldCapacity: 86, wiltingPoint: 38, rootDepth: 45 },
    clay: { min: 60, max: 87, fieldCapacity: 91, wiltingPoint: 43, rootDepth: 45 },
    sandy: { min: 50, max: 77, fieldCapacity: 79, wiltingPoint: 33, rootDepth: 45 },
  },
};

export function CropThresholdSettings({ onBack }: CropThresholdSettingsProps) {
  const [selectedCrop, setSelectedCrop] = useState<keyof typeof cropDatabase>('Tomato');
  const [selectedSoil, setSelectedSoil] = useState<'loamySand' | 'clay' | 'sandy'>('loamySand');
  const [minThreshold, setMinThreshold] = useState(50);
  const [maxThreshold, setMaxThreshold] = useState(80);
  const [seasonalAutoAdjust, setSeasonalAutoAdjust] = useState(true);
  const [isDraggingMin, setIsDraggingMin] = useState(false);
  const [isDraggingMax, setIsDraggingMax] = useState(false);

  const cropData = cropDatabase[selectedCrop][selectedSoil];
  const isInDangerZone = minThreshold <= cropData.wiltingPoint;

  const handleApplySmartConfig = () => {
    setMinThreshold(cropData.min);
    setMaxThreshold(cropData.max);
  };

  const handleSaveConfiguration = () => {
    // Save configuration logic here
    alert(`Configuration saved!\nCrop: ${selectedCrop}\nSoil: ${selectedSoil}\nRange: ${minThreshold}% - ${maxThreshold}%`);
  };

  const getSoilLabel = (type: string) => {
    if (type === 'loamySand') return 'Loamy Sand';
    if (type === 'clay') return 'Clay';
    return 'Sandy';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#10b981] to-[#0ea5e9] rounded-2xl p-6 md:p-8 shadow-xl">
        <div className="flex items-center gap-4 mb-4">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
          )}
          <div>
            <h1 className="text-3xl md:text-4xl text-white">Crop Profile & Thresholds</h1>
            <p className="text-white/80 mt-1">Intelligent agricultural calculator</p>
          </div>
        </div>
      </div>

      {/* Input Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Crop Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
          <label className="block text-sm text-[#64748b] mb-3">Select Crop</label>
          <div className="grid grid-cols-2 gap-3">
            {(Object.keys(cropDatabase) as Array<keyof typeof cropDatabase>).map((crop) => (
              <button
                key={crop}
                onClick={() => {
                  setSelectedCrop(crop);
                  const newData = cropDatabase[crop][selectedSoil];
                  setMinThreshold(newData.min);
                  setMaxThreshold(newData.max);
                }}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedCrop === crop
                    ? 'border-[#10b981] bg-green-50 text-[#10b981]'
                    : 'border-gray-200 text-[#64748b] hover:border-[#10b981]/50'
                }`}
              >
                <div className="text-2xl mb-2">
                  {crop === 'Tomato' && '🍅'}
                  {crop === 'Lettuce' && '🥬'}
                  {crop === 'Pepper' && '🌶️'}
                  {crop === 'Cucumber' && '🥒'}
                </div>
                <div className="text-sm">{crop}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Soil Type Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
          <label className="block text-sm text-[#64748b] mb-3">Select Soil Type</label>
          <div className="space-y-3">
            {(['loamySand', 'clay', 'sandy'] as const).map((soil) => (
              <button
                key={soil}
                onClick={() => {
                  setSelectedSoil(soil);
                  const newData = cropDatabase[selectedCrop][soil];
                  setMinThreshold(newData.min);
                  setMaxThreshold(newData.max);
                }}
                className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                  selectedSoil === soil
                    ? 'border-[#0ea5e9] bg-blue-50 text-[#0ea5e9]'
                    : 'border-gray-200 text-[#64748b] hover:border-[#0ea5e9]/50'
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                  <span className="text-xl">🌾</span>
                </div>
                <div className="text-left">
                  <div className="text-sm">{getSoilLabel(soil)}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Moisture Spectrum */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl text-[#333333] mb-1">Moisture Spectrum Control</h2>
            <p className="text-sm text-[#64748b]">Drag handles to set irrigation range</p>
          </div>
          <button
            onClick={handleApplySmartConfig}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#10b981] to-[#0ea5e9] text-white rounded-xl hover:shadow-lg transition-shadow"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Auto-Suggest</span>
          </button>
        </div>

        {/* Gradient Bar */}
        <div className="relative h-24 mb-8">
          {/* Background Gradient */}
          <div className="absolute top-8 left-0 right-0 h-12 rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 to-blue-500"></div>
            
            {/* Recommended Range Overlay */}
            <div
              className="absolute top-0 bottom-0 bg-green-500/30 border-2 border-green-500 border-dashed"
              style={{
                left: `${cropData.min}%`,
                width: `${cropData.max - cropData.min}%`,
              }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-green-600 whitespace-nowrap">
                Recommended Range
              </div>
            </div>

            {/* Selected Range */}
            <div
              className="absolute top-0 bottom-0 bg-white/40 backdrop-blur-sm"
              style={{
                left: `${minThreshold}%`,
                width: `${maxThreshold - minThreshold}%`,
              }}
            ></div>
          </div>

          {/* Min Handle */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0}
            dragMomentum={false}
            onDragStart={() => setIsDraggingMin(true)}
            onDragEnd={() => setIsDraggingMin(false)}
            onDrag={(e, info) => {
              const rect = (e.target as HTMLElement).parentElement?.getBoundingClientRect();
              if (rect) {
                const newValue = Math.max(0, Math.min(maxThreshold - 5, (info.point.x - rect.left) / rect.width * 100));
                setMinThreshold(Math.round(newValue));
              }
            }}
            className="absolute top-0 cursor-grab active:cursor-grabbing"
            style={{ left: `${minThreshold}%`, transform: 'translateX(-50%)' }}
          >
            <div className={`flex flex-col items-center ${isDraggingMin ? 'scale-110' : ''} transition-transform`}>
              <div className="bg-[#10b981] text-white px-3 py-2 rounded-lg shadow-lg text-sm whitespace-nowrap mb-2">
                Start: {minThreshold}%
              </div>
              <div className="w-6 h-6 bg-[#10b981] rounded-full shadow-xl border-4 border-white"></div>
              <div className="w-1 h-16 bg-[#10b981]"></div>
            </div>
          </motion.div>

          {/* Max Handle */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0}
            dragMomentum={false}
            onDragStart={() => setIsDraggingMax(true)}
            onDragEnd={() => setIsDraggingMax(false)}
            onDrag={(e, info) => {
              const rect = (e.target as HTMLElement).parentElement?.getBoundingClientRect();
              if (rect) {
                const newValue = Math.max(minThreshold + 5, Math.min(100, (info.point.x - rect.left) / rect.width * 100));
                setMaxThreshold(Math.round(newValue));
              }
            }}
            className="absolute top-0 cursor-grab active:cursor-grabbing"
            style={{ left: `${maxThreshold}%`, transform: 'translateX(-50%)' }}
          >
            <div className={`flex flex-col items-center ${isDraggingMax ? 'scale-110' : ''} transition-transform`}>
              <div className="bg-[#0ea5e9] text-white px-3 py-2 rounded-lg shadow-lg text-sm whitespace-nowrap mb-2">
                Stop: {maxThreshold}%
              </div>
              <div className="w-6 h-6 bg-[#0ea5e9] rounded-full shadow-xl border-4 border-white"></div>
              <div className="w-1 h-16 bg-[#0ea5e9]"></div>
            </div>
          </motion.div>
        </div>

        {/* Scale Labels */}
        <div className="flex justify-between text-xs text-[#64748b] mb-4">
          <span>0% (Dry)</span>
          <span>50% (Moderate)</span>
          <span>100% (Saturated)</span>
        </div>

        {/* Safety Warning */}
        {isInDangerZone && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 border-2 border-red-300 rounded-xl p-4 flex items-start gap-3"
          >
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-red-700">Safety Zone Warning</h3>
              <p className="text-sm text-red-600 mt-1">
                Minimum threshold ({minThreshold}%) is at or below wilting point ({cropData.wiltingPoint}%). 
                This may cause crop stress and reduced yield.
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Data Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg border border-blue-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-[#333333]">Field Capacity</h3>
          </div>
          <div className="text-3xl text-blue-600 mb-1">{cropData.fieldCapacity}%</div>
          <p className="text-sm text-[#64748b]">Maximum water retention</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-blue-600">
            <Info className="w-4 h-4" />
            <span>Soil fully saturated</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 shadow-lg border border-red-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-[#333333]">Wilting Point</h3>
          </div>
          <div className="text-3xl text-red-600 mb-1">{cropData.wiltingPoint}%</div>
          <p className="text-sm text-[#64748b]">Critical minimum level</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-red-600">
            <Info className="w-4 h-4" />
            <span>Plant stress begins</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg border border-green-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <Info className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-[#333333]">Root Depth</h3>
          </div>
          <div className="text-3xl text-green-600 mb-1">{cropData.rootDepth} cm</div>
          <p className="text-sm text-[#64748b]">Effective irrigation depth</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-green-600">
            <Info className="w-4 h-4" />
            <span>Sensor placement guide</span>
          </div>
        </div>
      </div>

      {/* Smart Features */}
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
        <h2 className="text-xl text-[#333333] mb-4">Smart Features</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border border-purple-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-[#333333]">Seasonal Auto-Adjust</h3>
                <p className="text-sm text-[#64748b]">Automatically adjust thresholds based on weather patterns</p>
              </div>
            </div>
            <button
              onClick={() => setSeasonalAutoAdjust(!seasonalAutoAdjust)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                seasonalAutoAdjust ? 'bg-[#10b981]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  seasonalAutoAdjust ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-[#333333] mb-1">Current Recommendation</h3>
                <p className="text-sm text-[#64748b]">
                  Based on {selectedCrop} in {getSoilLabel(selectedSoil)} soil, we recommend irrigating 
                  between <span className="text-[#10b981]">{cropData.min}%</span> and{' '}
                  <span className="text-[#0ea5e9]">{cropData.max}%</span> moisture levels for optimal growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-gray-200 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-[#333333]">Ready to apply changes?</h3>
            <p className="text-sm text-[#64748b]">
              Range: {minThreshold}% - {maxThreshold}% • {selectedCrop} • {getSoilLabel(selectedSoil)}
            </p>
          </div>
          <button
            onClick={handleSaveConfiguration}
            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-[#10b981] to-[#0ea5e9] text-white rounded-xl hover:shadow-xl transition-shadow text-lg"
          >
            Apply Smart Configuration
          </button>
        </div>
      </div>
    </div>
  );
}
