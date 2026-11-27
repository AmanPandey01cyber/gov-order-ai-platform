export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  DEPARTMENT_ADMIN = 'DEPARTMENT_ADMIN',
  OFFICER = 'OFFICER',
  TRANSLATOR = 'TRANSLATOR',
  CITIZEN = 'CITIZEN'
}

export const USER_ROLES = [
  UserRole.SUPER_ADMIN,
  UserRole.DEPARTMENT_ADMIN,
  UserRole.OFFICER,
  UserRole.TRANSLATOR,
  UserRole.CITIZEN
] as const;

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.SUPER_ADMIN]: 'Super Admin',
  [UserRole.DEPARTMENT_ADMIN]: 'Department Admin',
  [UserRole.OFFICER]: 'Government Officer',
  [UserRole.TRANSLATOR]: 'Language Translator',
  [UserRole.CITIZEN]: 'Citizen'
};

export const ROLE_DASHBOARDS: Record<UserRole, string> = {
  [UserRole.SUPER_ADMIN]: '/admin/dashboard',
  [UserRole.DEPARTMENT_ADMIN]: '/department-admin/dashboard',
  [UserRole.OFFICER]: '/officer/dashboard',
  [UserRole.TRANSLATOR]: '/translator/dashboard',
  [UserRole.CITIZEN]: '/citizen/dashboard'
};
