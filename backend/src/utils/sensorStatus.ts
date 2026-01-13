import { SensorType } from "../models/SensorReading";

export type SensorStatus = "good" | "warning" | "danger";

export function calculateSensorStatus(
  type: SensorType,
  value: number
): SensorStatus {
  switch (type) {
    case SensorType.MOISTURE:
      if (value < 35) return "danger";
      if (value <= 50) return "warning";
      return "good";

    case SensorType.TEMPERATURE:
      if (value > 32) return "danger";
      if (value >= 28) return "warning";
      return "good";

    case SensorType.HUMIDITY:
      if (value < 50 || value > 80) return "warning";
      return "good";

    case SensorType.LIGHT:
      if (value > 1000) return "danger";
      if (value >= 800) return "warning";
      return "good";

    default:
      return "good";
  }
}
