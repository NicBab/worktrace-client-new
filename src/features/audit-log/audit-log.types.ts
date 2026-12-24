// Read-only display model; the audit service will supply its server contract.
export interface AuditLogEvent {
  readonly id: string;
  readonly userName: string;
  readonly action: string;
  readonly module: string;
  readonly entityType: string;
  readonly entityId: string;
  readonly createdAt: string;
  readonly ipAddress: string;
  readonly device: string;
  readonly metadata: string;
}
