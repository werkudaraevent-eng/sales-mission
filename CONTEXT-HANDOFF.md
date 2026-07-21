# Sales Mission — Context Handoff

Tanggal: 2026-07-21

## Tujuan

Bangun aplikasi Sales Mission sebagai aplikasi terpisah dari LeadEngine.

- Repo terpisah.
- Deployment terpisah.
- Database business terpisah.
- Shared authentication dan tenant context dengan LeadEngine.
- Company/contact master tetap di LeadEngine.
- Hasil mission dan reporting tetap di Sales Mission.
- Tidak ada direct database access antar aplikasi.

## Domain ownership

### LeadEngine

- User identity/status/basic role.
- Tenant membership.
- Tenant switch access.
- `client_companies`.
- `contacts`.
- CRM leads, pipeline, opportunity.

### Sales Mission

- Mission scheduling.
- Initial contact information.
- Primary/supporting sales assignment.
- Mission status.
- Result form.
- Multiple contacts met.
- Supporting notes.
- Attachments.
- Reporting/KPI.
- Dynamic mission types and form templates.
- Operational settings.

## Business decisions

- Company wajib saat membuat mission.
- Contact opsional saat scheduling.
- Contact bisa ditambah saat initial contact atau kunjungan.
- Satu mission punya satu primary sales dan banyak supporting sales.
- Primary sales wajib menerima assignment.
- Supporting sales boleh accept/reject tanpa memblokir mission.
- Sales boleh `Accept`, `Reject`, dan `Request Reschedule`.
- Sales hanya mengajukan waktu baru; admin menyetujui reschedule.
- Konflik jadwal dicek untuk semua assigned sales.
- Travel buffer configurable dari Settings Admin; default 30 menit.
- Sales/Admin dapat membuat mission.
- Sales memakai list dan calendar.
- Admin memakai list, calendar, filters, queue, settings, reporting.
- Result form mobile-first.
- Supporting sales mengisi catatan terpisah.
- Primary sales mengompilasi dan submit hasil final.
- Satu mission bisa memiliki banyak contact.
- Existing contact/company dicari live melalui LeadEngine API.
- Simpan external ID dan snapshot nama/detail pada Sales Mission.
- Company/contact baru boleh dibuat dari Sales Mission, tetapi masuk `PENDING_REVIEW` di LeadEngine.
- Admin CRM memilih `MATCH_EXISTING` atau `CREATE_NEW` untuk contact.
- Contact tanpa identitas unik tidak boleh auto-match berdasarkan nama saja.
- Company pending tetap boleh dipakai untuk operasional mission.
- Mapping pending ke master otomatis memperbarui live relation; snapshot dan history tetap disimpan.
- Validasi required wajib sebelum submit.
- Result valid langsung masuk KPI/reporting.
- Tidak ada mandatory approval untuk setiap result.
- Admin hanya meminta `NEEDS_CLARIFICATION` jika ada pertanyaan spesifik.
- Tidak ada GPS, check-in/check-out, full offline, late/on-time metric di MVP.
- Admin bisa membuat mission type dan template form tanpa coding.
- Built-in types: `Meeting`, `Visit`, `Survey`, `Follow Up`.
- Core fields dikunci developer.
- Dynamic fields dikontrol admin.
- Template version tersimpan saat mission dibuat.
- Perubahan template hanya berlaku untuk mission baru.
- Autosave draft server; local pending retry jika koneksi gagal.
- Final submit memerlukan koneksi aktif.
- In-app notification default; email/WhatsApp optional via settings.
- Tenant switch tersedia seperti LeadEngine.
- Holding tenant dapat melihat semua business unit sesuai permission.
- `company_id` = tenant/internal business unit.
- `client_company_id` = customer yang dikunjungi.

## Documents already created in LeadEngine repo

Source repo: `D:\Website\Group Lead 2026`

- `docs/sales-mission-mvp-spec.md`
- `docs/sales-mission-flows.md`
- `docs/sales-mission-flow-review.html`
- `docs/decisions/ADR-001-sales-mission-separate-application.md`
- `tasks/plan.md`
- `tasks/todo.md`

## New repository

Folder: `D:\Website\Sales Mission`

Folder sudah dibuat. Scaffolding Next.js belum dibuat.

## Manual actions needed

- Open `D:\Website\Sales Mission` as VS Code workspace.
- Create empty GitHub repository `sales-mission`.
- Create separate Supabase project for Sales Mission.
- Add `.env.local` values manually; never share secrets in chat.
- Configure LeadEngine API credentials.
- Configure shared auth/SSO.
- Configure deployment/domain later.

## Immediate next step

Create standalone Next.js 16 + React 19 + TypeScript + Tailwind v4 + shadcn/ui + Supabase scaffold in `D:\Website\Sales Mission`.

Build only shell first:

- App layout.
- Sidebar.
- Tenant switcher placeholder.
- Dashboard placeholder.
- Auth/env scaffold.
- README.
- Vitest, Playwright, lint, typecheck, build scripts.

Do not implement full mission module before shell is validated.

## Prompt to resume

> Lanjutkan proyek Sales Mission dari `CONTEXT-HANDOFF.md`. Buat scaffolding standalone Next.js di folder ini. Jangan ubah LeadEngine. Mulai dari app shell, tenant switcher placeholder, Supabase/auth scaffold, README, tests, lint, typecheck, dan build.

## Cross-repo handoff

Untuk implementasi sisi LeadEngine, buka file `LEADENGINE-AUTH-SSO-HANDOFF.md`. File itu berisi contract SSO, API tenant membership, security rules, migration, tests, dan prompt siap tempel ke chatbox LeadEngine.
