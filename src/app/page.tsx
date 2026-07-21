import { AppShell } from "@/components/app-shell";
import { getAuthContext } from "@/lib/auth/session";

const metrics = [
  { label: "Missions this week", value: "24", detail: "+12% from last week", tone: "positive" },
  { label: "Awaiting response", value: "08", detail: "3 need attention today", tone: "warning" },
  { label: "Completion rate", value: "87%", detail: "Across active teams", tone: "neutral" },
];

const upcomingMissions = [
  { company: "Northstar Logistics", type: "Meeting", time: "Today · 10:30", owner: "AR", status: "Confirmed" },
  { company: "Sagara Foods", type: "Visit", time: "Today · 14:00", owner: "DN", status: "Awaiting response" },
  { company: "Vertex Manufacturing", type: "Follow Up", time: "Tomorrow · 09:00", owner: "MK", status: "Confirmed" },
];

export default async function Home() {
  const authContext = await getAuthContext();
  return <AppShell authContext={authContext}><div className="space-y-8">
    <header className="flex flex-col justify-between gap-5 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-end"><div><p className="eyebrow">Tuesday, 21 July 2026</p><h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-[var(--ink)] sm:text-4xl">Good morning, Arif.</h1><p className="mt-2 max-w-xl text-sm leading-6 text-[var(--muted)]">Keep every mission moving. Here is the operational pulse for your business unit.</p></div><button className="button-primary" type="button">+ Schedule mission</button></header>
    <section aria-label="Mission metrics" className="grid gap-4 md:grid-cols-3">{metrics.map((metric) => <article className="metric-card" key={metric.label}><p className="text-sm text-[var(--muted)]">{metric.label}</p><p className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-[var(--ink)]">{metric.value}</p><p className={`mt-3 text-xs font-medium ${metric.tone === "positive" ? "text-[var(--teal)]" : metric.tone === "warning" ? "text-[var(--orange)]" : "text-[var(--muted)]"}`}>{metric.detail}</p></article>)}</section>
    <section className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]"><article className="panel overflow-hidden"><div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4 sm:px-6"><div><p className="eyebrow">Operations</p><h2 className="mt-1 text-lg font-semibold text-[var(--ink)]">Upcoming missions</h2></div><a className="text-sm font-medium text-[var(--teal)] hover:underline" href="#missions">View all</a></div><div className="divide-y divide-[var(--line)]">{upcomingMissions.map((mission) => <div className="grid gap-3 px-5 py-4 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:px-6" key={`${mission.company}-${mission.time}`}><div className="flex items-center gap-3"><span className="avatar">{mission.owner}</span><div><p className="text-sm font-semibold text-[var(--ink)]">{mission.company}</p><p className="mt-1 text-xs text-[var(--muted)]">{mission.type} · {mission.time}</p></div></div><span className={`status-pill ${mission.status === "Confirmed" ? "status-confirmed" : "status-pending"}`}>{mission.status}</span><span className="hidden text-xs text-[var(--muted)] sm:block">{mission.owner}</span></div>)}</div></article>
      <article className="panel p-5 sm:p-6"><p className="eyebrow">Workspace status</p><h2 className="mt-1 text-lg font-semibold text-[var(--ink)]">Shell ready</h2><p className="mt-3 text-sm leading-6 text-[var(--muted)]">Mission data, reporting, and dynamic forms will connect here after auth and tenant context are wired to production services.</p><div className="mt-6 space-y-3">{["Supabase auth scaffold", "Tenant context placeholder", "LeadEngine API boundary"].map((item) => <div className="flex items-center gap-3 text-sm text-[var(--ink)]" key={item}><span className="check-dot">✓</span>{item}</div>)}</div></article></section>
  </div></AppShell>;
}
