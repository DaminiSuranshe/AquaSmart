export interface EnvironmentalOverride {
  type: "temperature" | "light" | "both";
  message: string;
}

export function evaluateEnvironmentalConditions(
  temperature: number,
  light: number
): EnvironmentalOverride | null {
  if (temperature > 32 && light > 900) {
    return {
      type: "both",
      message: "High temperature and light intensity detected"
    };
  }

  if (temperature > 32) {
    return {
      type: "temperature",
      message: "Temperature exceeds safe irrigation threshold"
    };
  }

  if (light > 900) {
    return {
      type: "light",
      message: "Light intensity too high for irrigation"
    };
  }

  return null;
}
