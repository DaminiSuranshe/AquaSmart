import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn
} from "typeorm";

@Entity("audit_logs")
export class AuditLog {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 100 })
  action!: string;

  @Column({ type: "varchar", length: 100 })
  entity!: string;

  @Column({ type: "varchar", length: 100 })
  entityId!: string;

  @Column({ type: "varchar", length: 150 })
  performedBy!: string;

  @Column({ type: "jsonb", nullable: true })
  metadata!: Record<string, any>;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date;
}
