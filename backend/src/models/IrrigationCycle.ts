import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn
} from "typeorm";

export enum IrrigationStage {
  IDLE = "idle",
  IRRIGATING = "irrigating",
  ANALYZING = "analyzing",
  FINALIZING = "finalizing",
  COMPLETE = "complete"
}

@Entity("irrigation_cycles")
export class IrrigationCycle {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "enum", enum: IrrigationStage })
  stage!: IrrigationStage;

  @Column({ type: "boolean" })
  isPumpOn!: boolean;

  @Column({ type: "timestamptz", nullable: true })
  startTime!: Date | null;

  @Column({ type: "timestamptz", nullable: true })
  endTime!: Date | null;

  @Column({ type: "int", nullable: true })
  durationSeconds!: number | null;

  @Column({ type: "varchar", length: 150 })
  triggerReason!: string;

  @Column({ type: "jsonb", nullable: true })
  environmentOverride!: Record<string, any> | null;

  @Column({ type: "float", default: 0 })
  waterUsedLiters!: number;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;
}
