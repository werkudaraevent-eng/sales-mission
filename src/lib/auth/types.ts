export type TenantRole = "HOLDING_ADMIN" | "TENANT_ADMIN" | "SALES" | "LEADENGINE_MEMBER";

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
  identityProvider: string | null;
  entraTenantId: string | null;
  entraObjectId: string | null;
};

export type AuthContext = {
  user: AuthUser;
  memberships: TenantMembership[];
  activeTenantId: string | null;
  source: "leadengine_api" | "shared_supabase_session" | "development_placeholder";
};