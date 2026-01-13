import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("analytics_snapshots")
export class AnalyticsSnapshot {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "timestamptz" })
  timestamp!: Date;

  @Column({ type: "float" })
  moisture!: number;

  @Column({ type: "float" })
  temperature!: number;

  @Column({ type: "float" })
  humidity!: number;

  @Column({ type: "float" })
  light!: number;

  @Column({ type: "boolean" })
  pumpState!: boolean;

  @Column({ type: "boolean" })
  irrigationTriggered!: boolean;
}
