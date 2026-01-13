import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { DashboardHeader } from './components/DashboardHeader';
import { SensorCard } from './components/SensorCard';
import { IrrigationStatus } from './components/IrrigationStatus';
import { RecheckVisualization } from './components/RecheckVisualization';
import { WaterBudget } from './components/WaterBudget';
import { AnalyticsPage } from './components/analytics/AnalyticsPage';
import { CropThresholdSettings } from './components/settings/CropThresholdSettings';
import { SystemSettings } from './components/settings/SystemSettings';
import { Droplet, Thermometer, Cloud, Sun } from 'lucide-react';

// Simulate real-time sensor data
function useSensorData() {
  const [sensors, setSensors] = useState({
    moisture: { value: 45, trend: [40, 42, 43, 45, 46, 45] },
    temperature: { value: 28, trend: [26, 27, 27.5, 28, 28.2, 28] },
    humidity: { value: 65, trend: [62, 63, 64, 65, 66, 65] },
    light: { value: 850, trend: [800, 820, 830, 840, 850, 850] },
  });

  const [irrigationCycle, setIrrigationCycle] = useState<
    'irrigating' | 'analyzing' | 'finalizing' | 'complete' | 'idle'
  >('idle');

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors((prev) => ({
        moisture: {
          value: Math.max(20, Math.min(80, prev.moisture.value + (Math.random() - 0.5) * 2)),
          trend: [...prev.moisture.trend.slice(1), prev.moisture.value],
        },
        temperature: {
          value: Math.max(20, Math.min(35, prev.temperature.value + (Math.random() - 0.5) * 0.5)),
          trend: [...prev.temperature.trend.slice(1), prev.temperature.value],
        },
        humidity: {
          value: Math.max(40, Math.min(90, prev.humidity.value + (Math.random() - 0.5) * 2)),
          trend: [...prev.humidity.trend.slice(1), prev.humidity.value],
        },
        light: {
          value: Math.max(200, Math.min(1200, prev.light.value + (Math.random() - 0.5) * 20)),
          trend: [...prev.light.trend.slice(1), prev.light.value],
        },
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Simulate irrigation cycle
  useEffect(() => {
    if (sensors.moisture.value < 40 && irrigationCycle === 'idle') {
      setIrrigationCycle('irrigating');
      
      const timer1 = setTimeout(() => setIrrigationCycle('analyzing'), 5000);
      const timer2 = setTimeout(() => setIrrigationCycle('finalizing'), 10000);
      const timer3 = setTimeout(() => setIrrigationCycle('complete'), 15000);
      const timer4 = setTimeout(() => setIrrigationCycle('idle'), 18000);
      
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    }
  }, [sensors.moisture.value, irrigationCycle]);

  return { sensors, irrigationCycle };
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const { sensors, irrigationCycle } = useSensorData();

  // Smart irrigation logic
  const isPumpOn = irrigationCycle === 'irrigating' && 
                   sensors.light.value < 900 && 
                   sensors.temperature.value < 32;

  const getIrrigationReason = () => {
    if (irrigationCycle === 'irrigating') {
      if (sensors.light.value >= 900) {
        return 'Pump OFF: High light intensity detected – delaying irrigation to prevent evaporation.';
      }
      if (sensors.temperature.value >= 32) {
        return 'Pump OFF: High temperature detected – delaying irrigation to prevent heat stress.';
      }
      return 'Pump ON: Soil moisture below threshold. Optimal conditions for irrigation.';
    }
    if (irrigationCycle === 'analyzing') {
      return 'Pump OFF: Analyzing soil absorption rate and moisture distribution.';
    }
    if (irrigationCycle === 'finalizing') {
      return 'Pump OFF: Finalizing irrigation cycle and updating system parameters.';
    }
    if (irrigationCycle === 'complete') {
      return 'Irrigation cycle completed successfully. Monitoring soil moisture levels.';
    }
    return 'Pump OFF: Soil moisture levels adequate. System in standby mode.';
  };

  const getEnvironmentOverride = () => {
    if (irrigationCycle === 'irrigating') {
      const highTemp = sensors.temperature.value >= 32;
      const highLight = sensors.light.value >= 900;
      
      if (highTemp && highLight) {
        return {
          type: 'both' as const,
          message: 'Irrigation delayed due to high temperature (32°C+) and intense sunlight (900+ Lux). System will resume when conditions improve.'
        };
      }
      if (highTemp) {
        return {
          type: 'temperature' as const,
          message: 'High temperature detected (32°C+). Delaying irrigation to prevent crop heat stress and water evaporation.'
        };
      }
      if (highLight) {
        return {
          type: 'light' as const,
          message: 'High light intensity detected (900+ Lux). Delaying irrigation to minimize evaporation and maximize water efficiency.'
        };
      }
    }
    return undefined;
  };

  // Determine sensor statuses
  const getMoistureStatus = () => {
    if (sensors.moisture.value < 35) return { status: 'danger' as const, text: 'Low' };
    if (sensors.moisture.value < 50) return { status: 'warning' as const, text: 'Moderate' };
    return { status: 'good' as const, text: 'Optimal' };
  };

  const getTempStatus = () => {
    if (sensors.temperature.value > 32) return { status: 'danger' as const, text: 'High' };
    if (sensors.temperature.value > 28) return { status: 'warning' as const, text: 'Warm' };
    return { status: 'good' as const, text: 'Optimal' };
  };

  const getHumidityStatus = () => {
    if (sensors.humidity.value < 50) return { status: 'warning' as const, text: 'Low' };
    if (sensors.humidity.value > 80) return { status: 'warning' as const, text: 'High' };
    return { status: 'good' as const, text: 'Optimal' };
  };

  const getLightStatus = () => {
    if (sensors.light.value > 1000) return { status: 'danger' as const, text: 'Very High' };
    if (sensors.light.value > 800) return { status: 'warning' as const, text: 'High' };
    return { status: 'good' as const, text: 'Moderate' };
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {activeTab === 'home' && (
          <div className="space-y-6">
            {/* Dashboard Header */}
            <DashboardHeader />

            {/* Live Sensor Monitoring Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <SensorCard
                title="Soil Moisture"
                value={sensors.moisture.value}
                unit="%"
                icon={Droplet}
                color="#0ea5e9"
                trend={sensors.moisture.trend}
                {...getMoistureStatus()}
              />
              <SensorCard
                title="Temperature (DHT11)"
                value={sensors.temperature.value}
                unit="°C"
                icon={Thermometer}
                color="#ef4444"
                trend={sensors.temperature.trend}
                {...getTempStatus()}
              />
              <SensorCard
                title="Humidity"
                value={sensors.humidity.value}
                unit="%"
                icon={Cloud}
                color="#10b981"
                trend={sensors.humidity.trend}
                {...getHumidityStatus()}
              />
              <SensorCard
                title="Light Intensity (LDR)"
                value={sensors.light.value}
                unit="Lux"
                icon={Sun}
                color="#f59e0b"
                trend={sensors.light.trend}
                {...getLightStatus()}
              />
            </div>

            {/* Smart Irrigation Status */}
            <IrrigationStatus
              isPumpOn={isPumpOn}
              reason={getIrrigationReason()}
              override={getEnvironmentOverride()}
            />

            {/* Two Column Layout for Recheck and Water Budget */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recheck Logic Visualization */}
              <RecheckVisualization stage={irrigationCycle === 'idle' ? 'complete' : irrigationCycle} />

              {/* Water Budget Summary */}
              <WaterBudget
                traditionalUsage={1200}
                optimizedUsage={720}
                savedLiters={480}
                efficiencyPercent={40}
              />
            </div>

            {/* Additional Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#10b981] to-[#0ea5e9] rounded-lg flex items-center justify-center">
                    <Droplet className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-[#333333]">Irrigation Cycles</h3>
                </div>
                <div className="text-3xl text-[#333333] mb-1">24</div>
                <p className="text-sm text-[#64748b]">This month</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#10b981] to-[#0ea5e9] rounded-lg flex items-center justify-center">
                    <Sun className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-[#333333]">Active Sensors</h3>
                </div>
                <div className="text-3xl text-[#333333] mb-1">4/4</div>
                <p className="text-sm text-[#64748b]">All operational</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#10b981] to-[#0ea5e9] rounded-lg flex items-center justify-center">
                    <Thermometer className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-[#333333]">Avg. Temperature</h3>
                </div>
                <div className="text-3xl text-[#333333] mb-1">27.5°C</div>
                <p className="text-sm text-[#64748b]">Last 7 days</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <AnalyticsPage />
        )}

        {activeTab === 'threshold' && (
          <CropThresholdSettings />
        )}

        {activeTab === 'settings' && (
          <SystemSettings />
        )}
      </main>
    </div>
  );
}