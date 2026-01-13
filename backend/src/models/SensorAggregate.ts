import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index
} from "typeorm";
import { SensorType } from "./SensorReading";

export enum AggregatePeriod {
  HOURLY = "hourly",
  DAILY = "daily",
  WEEKLY = "weekly",
  MONTHLY = "monthly"
}

@Entity("sensor_aggregates")
export class SensorAggregate {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "enum", enum: SensorType })
  sensorType!: SensorType;

  @Column({ type: "enum", enum: AggregatePeriod })
  period!: AggregatePeriod;

  @Index()
  @Column({ type: "timestamptz" })
  bucketStart!: Date;

  @Column({ type: "float" })
  minValue!: number;

  @Column({ type: "float" })
  maxValue!: number;

  @Column({ type: "float" })
  avgValue!: number;

  @Column({ type: "float" })
  stdDev!: number;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;
}
