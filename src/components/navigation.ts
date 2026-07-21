export const navigationItems = [
  { label: "Overview", href: "/", icon: "grid" },
  { label: "Missions", href: "#missions", icon: "calendar" },
  { label: "Team", href: "#team", icon: "users" },
  { label: "Reporting", href: "#reporting", icon: "chart" },
  { label: "Settings", href: "#settings", icon: "settings" },
] as const;

export const tenantOptions = [
  { id: "nusantara-holding", name: "Nusantara Holding", detail: "Holding tenant" },
  { id: "jakarta-west", name: "Jakarta West", detail: "Business unit" },
] as const;