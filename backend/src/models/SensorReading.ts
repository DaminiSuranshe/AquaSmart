import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index
} from "typeorm";

export enum SensorType {
  MOISTURE = "moisture",
  TEMPERATURE = "temperature",
  HUMIDITY = "humidity",
  LIGHT = "light"
}

@Entity("sensor_readings")
export class SensorReading {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "enum", enum: SensorType })
  sensorType!: SensorType;

  @Column({ type: "varchar", length: 50 })
  unit!: string;

  @Column({ type: "float" })
  value!: number;

  @Column({ type: "varchar", length: 100 })
  source!: string;

  @Index()
  @Column({ type: "timestamptz" })
  recordedAt!: Date;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;
}
