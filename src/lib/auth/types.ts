export type TenantRole = "HOLDING_ADMIN" | "TENANT_ADMIN" | "SALES";

export type TenantMembership = {
  tenantId: string;
  tenantName: string;
  tenantKind: "holding" | "business_unit";
  role: TenantRole;
  canViewAllBusinessUnits: boolean;
};

export type AuthUser = {
  id: string;
  email: string;
  displayName: string;
};

export type AuthContext = {
  user: AuthUser;
  memberships: TenantMembership[];
  activeTenantId: string | null;
};