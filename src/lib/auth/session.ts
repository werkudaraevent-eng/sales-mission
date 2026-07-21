import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AuthContext, AuthUser, TenantMembership } from "@/lib/auth/types";

export async function getAuthContext(): Promise<AuthContext | null> {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const authUser: AuthUser = {
    id: user.id,
    email: user.email ?? "",
    displayName: user.user_metadata?.full_name ?? user.email?.split("@")[0] ?? "User",
  };

  const memberships: TenantMembership[] = user.user_metadata?.tenant_memberships ?? [];
  const activeTenantId = user.user_metadata?.active_tenant_id ?? memberships[0]?.tenantId ?? null;

  return { user: authUser, memberships, activeTenantId };
}