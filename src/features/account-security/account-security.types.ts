export type SecurityActionPath =
  | "/password"
  | "/recovery-codes"
  | "/devices/revoke"
  | "/sessions/revoke"
  | "/sessions/revoke-all";
export interface SecurityAction {
  path: SecurityActionPath;
  label: string;
  id?: string;
}
export interface SecurityConfirmation {
  code: string;
  password: string;
  confirmPassword: string;
  currentPassword: string;
}
