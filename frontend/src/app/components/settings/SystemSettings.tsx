import { useState } from 'react';
import { 
  Droplet, 
  Thermometer, 
  Sun, 
  Bell, 
  Settings as SettingsIcon,
  AlertCircle,
  CheckCircle,
  Zap,
  TrendingDown,
  Calendar
} from 'lucide-react';

export function SystemSettings() {
  const [moistureTrigger, setMoistureTrigger] = useState(45);
  const [saturationTarget, setSaturationTarget] = useState(75);
  const [maxTempCutoff, setMaxTempCutoff] = useState(35);
  const [ldrRestriction, setLdrRestriction] = useState(900);
  const [dailyWaterBudget, setDailyWaterBudget] = useState(150);
  const [budgetAlert, setBudgetAlert] = useState(true);
  const [efficiencyMode, setEfficiencyMode] = useState(true);
  const [soilCalibration, setSoilCalibration] = useState('loamy');
  const [pumpDuration, setPumpDuration] = useState(20);
  
  // Notifications
  const [pumpAlerts, setPumpAlerts] = useState(true);
  const [drySoilWarning, setDrySoilWarning] = useState(true);
  const [dailyReports, setDailyReports] = useState(true);
  const [weeklyReports, setWeeklyReports] = useState(false);

  const systemHealth = {
    arduino: { status: 'healthy', uptime: '15d 6h' },
    dht11: { status: 'healthy', lastReading: '2min ago' },
    ldr: { status: 'healthy', lastReading: '2min ago' },
    moisture: { status: 'healthy', lastReading: '2min ago' },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#10b981] to-[#0ea5e9] rounded-2xl p-6 md:p-8 shadow-xl">
        <div className="flex items-center gap-3">
          <SettingsIcon className="w-8 h-8 text-white" />
          <div>
            <h1 className="text-3xl md:text-4xl text-white">System Settings</h1>
            <p className="text-white/80 mt-1">Advanced system intelligence control</p>
          </div>
        </div>
      </div>

      {/* Crop-Specific Threshold Presets */}
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
            <Droplet className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl text-[#333333]">Crop-Specific Threshold Presets</h2>
            <p className="text-sm text-[#64748b]">Configure moisture automation triggers</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Moisture Trigger Level */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-[#64748b]">Moisture Trigger Level (Start %)</label>
              <span className="text-lg text-[#10b981]">{moistureTrigger}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="60"
              value={moistureTrigger}
              onChange={(e) => setMoistureTrigger(Number(e.target.value))}
              className="w-full h-2 bg-gradient-to-r from-red-300 to-green-500 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #ef4444 0%, #10b981 ${moistureTrigger}%, #cbd5e1 ${moistureTrigger}%, #cbd5e1 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-[#64748b] mt-2">
              <span>20% (Dry)</span>
              <span>40% (Moderate)</span>
              <span>60% (Moist)</span>
            </div>
            <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-[#64748b]">
                💡 Pump will start when moisture drops below {moistureTrigger}%
              </p>
            </div>
          </div>

          {/* Saturation Target */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-[#64748b]">Saturation Target (Stop %)</label>
              <span className="text-lg text-[#0ea5e9]">{saturationTarget}%</span>
            </div>
            <input
              type="range"
              min="60"
              max="90"
              value={saturationTarget}
              onChange={(e) => setSaturationTarget(Number(e.target.value))}
              className="w-full h-2 bg-gradient-to-r from-green-300 to-blue-500 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #10b981 0%, #0ea5e9 ${(saturationTarget - 60) / 30 * 100}%, #cbd5e1 ${(saturationTarget - 60) / 30 * 100}%, #cbd5e1 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-[#64748b] mt-2">
              <span>60% (Optimal)</span>
              <span>75% (Saturated)</span>
              <span>90% (Maximum)</span>
            </div>
            <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-[#64748b]">
                💡 Pump will stop when moisture reaches {saturationTarget}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Environmental Override Rules */}
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl text-[#333333]">Environmental Override Rules</h2>
            <p className="text-sm text-[#64748b]">Context-aware safety protections</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Temperature Cutoff */}
          <div className="p-5 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl border border-red-200">
            <div className="flex items-center gap-2 mb-4">
              <Thermometer className="w-5 h-5 text-red-600" />
              <h3 className="text-[#333333]">Max Temperature Cutoff</h3>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl text-red-600">{maxTempCutoff}</span>
              <span className="text-lg text-[#64748b]">°C</span>
            </div>
            <input
              type="range"
              min="30"
              max="40"
              value={maxTempCutoff}
              onChange={(e) => setMaxTempCutoff(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer mb-3"
              style={{
                background: `linear-gradient(to right, #f59e0b 0%, #ef4444 ${(maxTempCutoff - 30) / 10 * 100}%, #cbd5e1 ${(maxTempCutoff - 30) / 10 * 100}%, #cbd5e1 100%)`
              }}
            />
            <p className="text-xs text-[#64748b]">
              Irrigation pauses when temperature exceeds {maxTempCutoff}°C to prevent evaporation
            </p>
          </div>

          {/* LDR Restriction */}
          <div className="p-5 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl border border-yellow-200">
            <div className="flex items-center gap-2 mb-4">
              <Sun className="w-5 h-5 text-amber-600" />
              <h3 className="text-[#333333]">Sunlight Restriction (LDR)</h3>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl text-amber-600">{ldrRestriction}</span>
              <span className="text-lg text-[#64748b]">Lux</span>
            </div>
            <input
              type="range"
              min="700"
              max="1200"
              step="50"
              value={ldrRestriction}
              onChange={(e) => setLdrRestriction(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer mb-3"
              style={{
                background: `linear-gradient(to right, #fbbf24 0%, #f59e0b ${(ldrRestriction - 700) / 500 * 100}%, #cbd5e1 ${(ldrRestriction - 700) / 500 * 100}%, #cbd5e1 100%)`
              }}
            />
            <p className="text-xs text-[#64748b]">
              Irrigation pauses when light intensity exceeds {ldrRestriction} Lux to avoid evaporation
            </p>
          </div>
        </div>

        <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[#333333] mb-1">Smart Protection Active</h3>
              <p className="text-sm text-[#64748b]">
                System will automatically delay irrigation during high temperature (&gt;{maxTempCutoff}°C) 
                or intense sunlight (&gt;{ldrRestriction} Lux) to maximize water efficiency.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Water Budgeting & Quota Management */}
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
            <TrendingDown className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl text-[#333333]">Water Budgeting & Quota Management</h2>
            <p className="text-sm text-[#64748b]">Control daily water consumption</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Daily Water Budget */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-[#64748b]">Daily Water Budget</label>
              <span className="text-lg text-[#0ea5e9]">{dailyWaterBudget}L</span>
            </div>
            <input
              type="range"
              min="50"
              max="300"
              step="10"
              value={dailyWaterBudget}
              onChange={(e) => setDailyWaterBudget(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #0ea5e9 0%, #0ea5e9 ${(dailyWaterBudget - 50) / 250 * 100}%, #cbd5e1 ${(dailyWaterBudget - 50) / 250 * 100}%, #cbd5e1 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-[#64748b] mt-2">
              <span>50L (Conservative)</span>
              <span>150L (Moderate)</span>
              <span>300L (Liberal)</span>
            </div>
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200 flex items-center justify-between">
              <div>
                <h3 className="text-[#333333] text-sm mb-1">Alert on Limit Breach</h3>
                <p className="text-xs text-[#64748b]">Notify when budget exceeded</p>
              </div>
              <button
                onClick={() => setBudgetAlert(!budgetAlert)}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  budgetAlert ? 'bg-[#f59e0b]' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    budgetAlert ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 flex items-center justify-between">
              <div>
                <h3 className="text-[#333333] text-sm mb-1">Efficiency Mode (Recheck Loop)</h3>
                <p className="text-xs text-[#64748b]">Verify soil absorption</p>
              </div>
              <button
                onClick={() => setEfficiencyMode(!efficiencyMode)}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  efficiencyMode ? 'bg-[#10b981]' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    efficiencyMode ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {efficiencyMode && (
            <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border border-purple-200">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[#333333] mb-1">Efficiency Mode Active</h3>
                  <p className="text-sm text-[#64748b]">
                    System will pause after irrigation to analyze soil absorption, then recheck moisture 
                    levels before finalizing. This ensures optimal water usage and prevents over-watering.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hardware Calibration & Maintenance */}
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center">
            <SettingsIcon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl text-[#333333]">Hardware Calibration & Maintenance</h2>
            <p className="text-sm text-[#64748b]">Sensor tuning and system diagnostics</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Soil Calibration */}
          <div>
            <label className="block text-sm text-[#64748b] mb-3">Soil Moisture Calibration</label>
            <div className="grid grid-cols-3 gap-3">
              {['sandy', 'loamy', 'clay'].map((type) => (
                <button
                  key={type}
                  onClick={() => setSoilCalibration(type)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    soilCalibration === type
                      ? 'border-[#10b981] bg-green-50 text-[#10b981]'
                      : 'border-gray-200 text-[#64748b] hover:border-[#10b981]/50'
                  }`}
                >
                  <div className="text-2xl mb-2">🌾</div>
                  <div className="text-sm capitalize">{type}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Pump Duration */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm text-[#64748b]">Pump Pulse Duration (seconds)</label>
              <span className="text-lg text-[#0ea5e9]">{pumpDuration}s</span>
            </div>
            <input
              type="range"
              min="10"
              max="60"
              step="5"
              value={pumpDuration}
              onChange={(e) => setPumpDuration(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #0ea5e9 0%, #0ea5e9 ${(pumpDuration - 10) / 50 * 100}%, #cbd5e1 ${(pumpDuration - 10) / 50 * 100}%, #cbd5e1 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-[#64748b] mt-2">
              <span>10s (Quick)</span>
              <span>30s (Standard)</span>
              <span>60s (Extended)</span>
            </div>
          </div>

          {/* System Health Indicators */}
          <div className="p-5 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200">
            <h3 className="text-[#333333] mb-4">System Health Status</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(systemHealth).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="w-12 h-12 mx-auto mb-2 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="text-sm text-[#333333] capitalize mb-1">{key}</div>
                  <div className="text-xs text-green-600">Healthy</div>
                  <div className="text-xs text-[#64748b] mt-1">{value.uptime || value.lastReading}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Notifications & Reports */}
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-lg flex items-center justify-center">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl text-[#333333]">Notifications & Reports</h2>
            <p className="text-sm text-[#64748b]">Stay informed about system activity</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200 flex items-center justify-between">
            <div className="flex items-start gap-3">
              <Droplet className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-[#333333] text-sm mb-1">Pump ON/OFF Alerts</h3>
                <p className="text-xs text-[#64748b]">Real-time irrigation notifications</p>
              </div>
            </div>
            <button
              onClick={() => setPumpAlerts(!pumpAlerts)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors flex-shrink-0 ${
                pumpAlerts ? 'bg-[#0ea5e9]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  pumpAlerts ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-xl border border-red-200 flex items-center justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-[#333333] text-sm mb-1">Dry Soil Warning</h3>
                <p className="text-xs text-[#64748b]">Alert if dry for {'>'} 2 hours</p>
              </div>
            </div>
            <button
              onClick={() => setDrySoilWarning(!drySoilWarning)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors flex-shrink-0 ${
                drySoilWarning ? 'bg-[#ef4444]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  drySoilWarning ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border border-green-200 flex items-center justify-between">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-[#333333] text-sm mb-1">Daily Savings Report</h3>
                <p className="text-xs text-[#64748b]">Water efficiency summary</p>
              </div>
            </div>
            <button
              onClick={() => setDailyReports(!dailyReports)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors flex-shrink-0 ${
                dailyReports ? 'bg-[#10b981]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  dailyReports ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border border-purple-200 flex items-center justify-between">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-[#333333] text-sm mb-1">Weekly Savings Report</h3>
                <p className="text-xs text-[#64748b]">Comprehensive analysis</p>
              </div>
            </div>
            <button
              onClick={() => setWeeklyReports(!weeklyReports)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors flex-shrink-0 ${
                weeklyReports ? 'bg-[#a855f7]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  weeklyReports ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-gray-200 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-[#333333]">Configuration Summary</h3>
            <p className="text-sm text-[#64748b]">
              {moistureTrigger}% trigger • {saturationTarget}% target • {dailyWaterBudget}L daily budget
            </p>
          </div>
          <button
            onClick={() => alert('System settings saved successfully!')}
            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-[#10b981] to-[#0ea5e9] text-white rounded-xl hover:shadow-xl transition-shadow text-lg"
          >
            Save All Settings
          </button>
        </div>
      </div>
    </div>
  );
}