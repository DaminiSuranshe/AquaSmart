import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  UpdateDateColumn
} from "typeorm";

@Entity("crop_thresholds")
export class CropThreshold {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 100, unique: true })
  cropType!: string;

  @Column({ type: "float" })
  moistureMin!: number;

  @Column({ type: "float" })
  moistureMax!: number;

  @Column({ type: "float" })
  temperatureMin!: number;

  @Column({ type: "float" })
  temperatureMax!: number;

  @Column({ type: "float" })
  humidityMin!: number;

  @Column({ type: "float" })
  humidityMax!: number;

  @Column({ type: "float" })
  lightMin!: number;

  @Column({ type: "float" })
  lightMax!: number;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date;
}
