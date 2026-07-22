import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AuthContext, AuthUser, TenantMembership } from "@/lib/auth/types";
import { getLeadEngineMemberships } from "@/lib/leadengine/client";

export async function getAuthContext(): Promise<AuthContext | null> {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  if (claimsError || !claimsData?.claims?.sub) return null;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.id !== claimsData.claims.sub) return null;

  const displayName = user.user_metadata?.full_name ?? user.user_metadata?.name ?? ([user.user_metadata?.given_name, user.user_metadata?.family_name].filter(Boolean).join(" ") || "New User");
  const authUser: AuthUser = {
    id: user.id,
    email: user.email ?? "",
    displayName,
    identityProvider: user.app_metadata?.provider ?? null,
    entraTenantId: user.user_metadata?.tid ?? user.user_metadata?.tenant_id ?? null,
    entraObjectId: user.user_metadata?.oid ?? user.user_metadata?.object_id ?? null,
  };

  const { data: { session } } = await supabase.auth.getSession();
  const leadEngineMemberships = session?.access_token ? await getLeadEngineMemberships(session.access_token) : null;
  const memberships: TenantMembership[] = leadEngineMemberships?.memberships ?? [];
  const activeTenantId = leadEngineMemberships?.activeTenantId ?? memberships[0]?.tenantId ?? null;

  return { user: authUser, memberships, activeTenantId, source: leadEngineMemberships ? "leadengine_api" : "shared_supabase_session" };
}