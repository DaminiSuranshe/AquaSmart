import { ingestSensorReading } from "../services/sensorService";
import { SensorType } from "../models/SensorReading";

export async function simulateSensors() {
  await ingestSensorReading(SensorType.MOISTURE, 35 + Math.random() * 30, "%");
  await ingestSensorReading(SensorType.TEMPERATURE, 24 + Math.random() * 10, "°C");
  await ingestSensorReading(SensorType.HUMIDITY, 55 + Math.random() * 20, "%");
  await ingestSensorReading(SensorType.LIGHT, 600 + Math.random() * 400, "Lux");
}
