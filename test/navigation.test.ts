import { describe, expect, it } from "vitest";
import { navigationItems, tenantOptions } from "@/components/navigation";

describe("Sales Mission shell navigation", () => {
  it("keeps overview as first route", () => {
    expect(navigationItems[0]).toMatchObject({ label: "Overview", href: "/" });
  });

  it("provides holding and business unit tenant placeholders", () => {
    expect(tenantOptions.map((tenant) => tenant.detail)).toEqual(["Holding tenant", "Business unit"]);
  });
});