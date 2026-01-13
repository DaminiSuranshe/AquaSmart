import { AppDataSource } from "../config/database";
import { AuditLog } from "../models/AuditLog";

const auditRepo = AppDataSource.getRepository(AuditLog);

export async function logAudit(
  action: string,
  entity: string,
  entityId: string,
  performedBy: string,
  metadata?: Record<string, any>
) {
  const log = auditRepo.create({
    action,
    entity,
    entityId,
    performedBy,
    metadata
  });

  await auditRepo.save(log);
}
