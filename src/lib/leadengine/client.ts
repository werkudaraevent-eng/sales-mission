import { getLeadEngineConfig } from "@/lib/leadengine/config";
import type { TenantMembership } from "@/lib/auth/types";

type LeadEngineMembershipResponse = { memberships: TenantMembership[]; activeTenantId: string | null };

export async function getLeadEngineMemberships(accessToken: string): Promise<LeadEngineMembershipResponse | null> {
  const config = getLeadEngineConfig();
  if (!config) return null;

  const response = await fetch(`${config.baseUrl}/api/v1/tenant-memberships`, {
    headers: { Authorization: `Bearer ${accessToken}`, "X-API-Key": config.apiKey, Accept: "application/json" },
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`LeadEngine membership request failed: ${response.status}`);
  return response.json() as Promise<LeadEngineMembershipResponse>;
}