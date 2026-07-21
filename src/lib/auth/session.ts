import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AuthContext, AuthUser, TenantMembership } from "@/lib/auth/types";
import { getLeadEngineMemberships } from "@/lib/leadengine/client";

export async function getAuthContext(): Promise<AuthContext | null> {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const authUser: AuthUser = {
    id: user.id,
    email: user.email ?? "",
    displayName: user.user_metadata?.full_name ?? user.email?.split("@")[0] ?? "User",
  };

  const { data: { session } } = await supabase.auth.getSession();
  const leadEngineMemberships = session?.access_token ? await getLeadEngineMemberships(session.access_token) : null;
  const memberships: TenantMembership[] = leadEngineMemberships?.memberships ?? [];
  const activeTenantId = leadEngineMemberships?.activeTenantId ?? memberships[0]?.tenantId ?? null;

  return { user: authUser, memberships, activeTenantId, source: leadEngineMemberships ? "leadengine_api" : "shared_supabase_session" };
}