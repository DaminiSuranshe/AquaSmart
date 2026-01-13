import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn
} from "typeorm";

@Entity("water_budget")
export class WaterBudget {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "date", unique: true })
  date!: string;

  @Column({ type: "float" })
  traditionalUsage!: number;

  @Column({ type: "float" })
  optimizedUsage!: number;

  @Column({ type: "float" })
  savedLiters!: number;

  @Column({ type: "float" })
  efficiencyPercent!: number;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;
}
