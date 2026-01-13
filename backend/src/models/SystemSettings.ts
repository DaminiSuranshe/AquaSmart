import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  UpdateDateColumn
} from "typeorm";

@Entity("system_settings")
export class SystemSettings {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "float" })
  pumpFlowRate!: number;

  @Column({ type: "int" })
  defaultIrrigationDuration!: number;

  @Column({ type: "float" })
  lightCutoff!: number;

  @Column({ type: "float" })
  temperatureCutoff!: number;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;
}
