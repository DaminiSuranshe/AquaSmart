import { useState } from 'react';
import { AnalyticsHeader } from './AnalyticsHeader';
import { ImpactCard } from './ImpactCard';
import { EnvironmentalCorrelation } from './EnvironmentalCorrelation';
import { WeeklyWaterBudget } from './WeeklyWaterBudget';
import { IrrigationTimeline } from './IrrigationTimeline';
import { Droplet, Layers, Settings } from 'lucide-react';

export function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month'>('week');

  // Generate mock data based on time range
  const getEnvironmentalData = () => {
    if (timeRange === 'day') {
      return [
        { time: '00:00', moisture: 68, temperature: 22 },
        { time: '03:00', moisture: 67, temperature: 21 },
        { time: '06:00', moisture: 58, temperature: 23 },
        { time: '09:00', moisture: 52, temperature: 26 },
        { time: '12:00', moisture: 45, temperature: 32 },
        { time: '15:00', moisture: 42, temperature: 31 },
        { time: '18:00', moisture: 55, temperature: 27 },
        { time: '21:00', moisture: 62, temperature: 24 },
        { time: '24:00', moisture: 65, temperature: 22 },
      ];
    } else if (timeRange === 'week') {
      return [
        { time: 'Mon', moisture: 62, temperature: 26 },
        { time: 'Tue', moisture: 58, temperature: 28 },
        { time: 'Wed', moisture: 54, temperature: 30 },
        { time: 'Thu', moisture: 51, temperature: 32 },
        { time: 'Fri', moisture: 48, temperature: 31 },
        { time: 'Sat', moisture: 55, temperature: 29 },
        { time: 'Sun', moisture: 60, temperature: 27 },
      ];
    } else {
      return [
        { time: 'Week 1', moisture: 65, temperature: 25 },
        { time: 'Week 2', moisture: 60, temperature: 27 },
        { time: 'Week 3', moisture: 55, temperature: 29 },
        { time: 'Week 4', moisture: 58, temperature: 28 },
      ];
    }
  };

  const getWeeklyData = () => {
    return [
      { day: 'Mon', actual: 95, traditional: 180 },
      { day: 'Tue', actual: 88, traditional: 175 },
      { day: 'Wed', actual: 102, traditional: 185 },
      { day: 'Thu', actual: 78, traditional: 170 },
      { day: 'Fri', actual: 92, traditional: 180 },
      { day: 'Sat', actual: 85, traditional: 175 },
      { day: 'Sun', actual: 90, traditional: 180 },
    ];
  };

  const getIrrigationEvents = () => {
    if (timeRange === 'day') {
      return [
        { 
          id: '1', 
          startTime: '06:15', 
          endTime: '06:32', 
          duration: 17, 
          waterUsed: 45, 
          recheckPassed: true,
          position: 26,
          width: 3
        },
        { 
          id: '2', 
          startTime: '18:20', 
          endTime: '18:38', 
          duration: 18, 
          waterUsed: 48, 
          recheckPassed: true,
          position: 76,
          width: 3
        },
      ];
    } else if (timeRange === 'week') {
      return [
        { id: '1', startTime: 'Mon 06:15', endTime: 'Mon 06:32', duration: 17, waterUsed: 45, recheckPassed: true, position: 3, width: 1.5 },
        { id: '2', startTime: 'Mon 18:20', endTime: 'Mon 18:38', duration: 18, waterUsed: 48, recheckPassed: true, position: 10, width: 1.5 },
        { id: '3', startTime: 'Tue 06:10', endTime: 'Tue 06:25', duration: 15, waterUsed: 42, recheckPassed: true, position: 17, width: 1.5 },
        { id: '4', startTime: 'Wed 06:20', endTime: 'Wed 06:40', duration: 20, waterUsed: 52, recheckPassed: true, position: 31, width: 2 },
        { id: '5', startTime: 'Wed 18:15', endTime: 'Wed 18:30', duration: 15, waterUsed: 40, recheckPassed: true, position: 38, width: 1.5 },
        { id: '6', startTime: 'Thu 06:30', endTime: 'Thu 06:48', duration: 18, waterUsed: 46, recheckPassed: true, position: 46, width: 1.8 },
        { id: '7', startTime: 'Fri 06:25', endTime: 'Fri 06:42', duration: 17, waterUsed: 44, recheckPassed: true, position: 60, width: 1.7 },
        { id: '8', startTime: 'Fri 18:30', endTime: 'Fri 18:50', duration: 20, waterUsed: 50, recheckPassed: true, position: 68, width: 2 },
        { id: '9', startTime: 'Sat 06:15', endTime: 'Sat 06:35', duration: 20, waterUsed: 48, recheckPassed: true, position: 74, width: 2 },
        { id: '10', startTime: 'Sun 06:20', endTime: 'Sun 06:38', duration: 18, waterUsed: 46, recheckPassed: true, position: 88, width: 1.8 },
      ];
    } else {
      return [
        { id: '1', startTime: 'Week 1', endTime: 'Week 1', duration: 340, waterUsed: 850, recheckPassed: true, position: 5, width: 8 },
        { id: '2', startTime: 'Week 2', endTime: 'Week 2', duration: 320, waterUsed: 780, recheckPassed: true, position: 30, width: 8 },
        { id: '3', startTime: 'Week 3', endTime: 'Week 3', duration: 360, waterUsed: 920, recheckPassed: true, position: 55, width: 8 },
        { id: '4', startTime: 'Week 4', endTime: 'Week 4', duration: 330, waterUsed: 810, recheckPassed: true, position: 80, width: 8 },
      ];
    }
  };

  const getImpactData = () => {
    if (timeRange === 'day') {
      return {
        waterSaved: 120,
        avgMoisture: 58,
        pumpEfficiency: 98,
      };
    } else if (timeRange === 'week') {
      return {
        waterSaved: 630,
        avgMoisture: 62,
        pumpEfficiency: 97,
      };
    } else {
      return {
        waterSaved: 2400,
        avgMoisture: 64,
        pumpEfficiency: 96,
      };
    }
  };

  const impactData = getImpactData();

  return (
    <div className="space-y-6">
      {/* Header with Time Range Toggle */}
      <AnalyticsHeader timeRange={timeRange} setTimeRange={setTimeRange} />

      {/* Impact Hero Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <ImpactCard
          title="Water Saved"
          value={impactData.waterSaved.toString()}
          unit="L"
          icon={Droplet}
          color="#10b981"
          bgColor="bg-green-100"
          trend={{ value: 15, direction: 'up' }}
        />
        <ImpactCard
          title="Average Soil Moisture"
          value={impactData.avgMoisture.toString()}
          unit="%"
          icon={Layers}
          color="#0ea5e9"
          bgColor="bg-blue-100"
          trend={{ value: 8, direction: 'up' }}
        />
        <ImpactCard
          title="Pump Efficiency"
          value={impactData.pumpEfficiency.toString()}
          unit="%"
          icon={Settings}
          color="#64748b"
          bgColor="bg-gray-100"
          trend={{ value: 2, direction: 'up' }}
        />
      </div>

      {/* Environmental Correlation Chart */}
      <EnvironmentalCorrelation data={getEnvironmentalData()} timeRange={timeRange} />

      {/* Weekly Water Budget */}
      <WeeklyWaterBudget data={getWeeklyData()} dailyLimit={120} />

      {/* Irrigation Activity Timeline */}
      <IrrigationTimeline events={getIrrigationEvents()} timeRange={timeRange} />
    </div>
  );
}
