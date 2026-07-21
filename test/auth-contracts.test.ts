import { describe, expect, it } from "vitest";
import type { TenantMembership } from "@/lib/auth/types";

describe("auth and tenant contracts", () => {
  it("represents holding access separately from business unit access", () => {
    const membership: TenantMembership = {
      tenantId: "holding-1",
      tenantName: "Nusantara Holding",
      tenantKind: "holding",
      role: "HOLDING_ADMIN",
      canViewAllBusinessUnits: true,
    };

    expect(membership.canViewAllBusinessUnits).toBe(true);
    expect(membership.tenantKind).toBe("holding");
  });
});