const INTERNAL_ROLES = new Set([
  'Founder',
  'ExecutiveAdministrator',
  'SalesOperator',
  'ProcurementOperator',
  'FinanceOperator',
  'ComplianceOperator',
  'OperationsOperator',
  'AuditorReviewer',
] as const)

export type NposActor = {
  id: string
  active: boolean
  roles: readonly string[]
}

/**
 * Coarse application-entry policy only.
 * Every data operation must still enforce resource- and field-level access
 * in its server-side domain service and Payload access function.
 */
export function canAccessNpos(actor: NposActor | null | undefined): boolean {
  if (!actor || !actor.id || actor.active !== true || actor.roles.length === 0) {
    return false
  }

  return actor.roles.some((role) => INTERNAL_ROLES.has(role as never))
}
