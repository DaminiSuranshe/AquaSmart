import { Card } from "./ui/card";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Droplets, ThermometerSun } from "lucide-react";

export function AnalyticsPage() {
  // Mock historical data
  const weeklyData = [
    { day: "Mon", moisture: 45, temp: 24, water: 85 },
    { day: "Tue", moisture: 42, temp: 26, water: 92 },
    { day: "Wed", moisture: 48, temp: 23, water: 78 },
    { day: "Thu", moisture: 50, temp: 22, water: 75 },
    { day: "Fri", moisture: 46, temp: 25, water: 88 },
    { day: "Sat", moisture: 43, temp: 27, water: 95 },
    { day: "Sun", moisture: 47, temp: 24, water: 82 },
  ];

  const monthlyWaterUsage = [
    { month: "Jan", traditional: 2800, smart: 1950 },
    { month: "Feb", traditional: 2600, smart: 1820 },
    { month: "Mar", traditional: 3100, smart: 2150 },
    { month: "Apr", traditional: 3400, smart: 2340 },
    { month: "May", traditional: 3800, smart: 2580 },
    { month: "Jun", traditional: 4200, smart: 2850 },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#10b981] to-[#0ea5e9] rounded-2xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-white/90">Historical trends and performance insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-xl p-6 bg-gradient-to-br from-[#10b981]/10 to-[#10b981]/5 border-2 border-[#10b981]">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-3 bg-[#10b981] rounded-lg">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg. Efficiency</p>
              <p className="text-3xl font-bold text-[#10b981]">87%</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2">↑ 12% from last month</p>
        </Card>

        <Card className="rounded-xl p-6 bg-gradient-to-br from-[#0ea5e9]/10 to-[#0ea5e9]/5 border-2 border-[#0ea5e9]">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-3 bg-[#0ea5e9] rounded-lg">
              <Droplets className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Water Saved</p>
              <p className="text-3xl font-bold text-[#0ea5e9]">8,450L</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2">This month</p>
        </Card>

        <Card className="rounded-xl p-6 bg-gradient-to-br from-amber-500/10 to-amber-500/5 border-2 border-amber-500">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-3 bg-amber-500 rounded-lg">
              <ThermometerSun className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg. Soil Temp</p>
              <p className="text-3xl font-bold text-amber-600">24.5°C</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2">Optimal range</p>
        </Card>
      </div>

      {/* Weekly Trends */}
      <Card className="rounded-xl p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Weekly Sensor Trends</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="day" tick={{ fill: "#64748b" }} />
            <YAxis tick={{ fill: "#64748b" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="moisture" stroke="#10b981" strokeWidth={2} name="Soil Moisture (%)" />
            <Line type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={2} name="Temperature (°C)" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Monthly Water Comparison */}
      <Card className="rounded-xl p-6 md:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Monthly Water Usage Comparison</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={monthlyWaterUsage}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fill: "#64748b" }} />
            <YAxis tick={{ fill: "#64748b" }} label={{ value: "Liters", angle: -90, position: "insideLeft" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Area type="monotone" dataKey="traditional" stackId="1" stroke="#64748b" fill="#64748b" opacity={0.6} name="Traditional" />
            <Area type="monotone" dataKey="smart" stackId="2" stroke="#10b981" fill="#10b981" opacity={0.8} name="AquaSmart" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
