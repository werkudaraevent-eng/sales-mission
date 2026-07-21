# LeadEngine Task Handoff — Shared Auth, SSO, and Tenant API

Tanggal: 2026-07-21

## Cara pakai

Buka `D:\Website\Group Lead 2026` di VS Code, lalu tempel prompt di bagian bawah ke chatbox LeadEngine.

## Konteks arsitektur

Sales Mission adalah aplikasi terpisah dari LeadEngine:

- Repository, deployment, dan business database terpisah.
- LeadEngine tetap menjadi source of truth untuk user identity, user status, role dasar, tenant membership, tenant switch access, `client_companies`, dan `contacts`.
- Sales Mission menjadi source of truth untuk mission scheduling, mission result, reporting/KPI, dynamic mission types/templates, dan operational settings.
- Tidak boleh ada direct database access dari Sales Mission ke database LeadEngine.
- Sales Mission sudah memiliki scaffold Next.js dan server-only adapter untuk API LeadEngine.
- Sales Mission memakai Supabase project terpisah; karena itu cookie Supabase LeadEngine tidak otomatis dapat dipakai lintas aplikasi/domain.

## Temuan implementasi saat ini

LeadEngine saat ini sudah memiliki:

- Supabase SSR auth.
- Login `/login`.
- Session refresh di `src/proxy.ts`.
- Membership `company_members`.
- Tenant table `companies`.
- Active tenant browser cookie `active_company`.
- Server-side membership validation dan RLS.

LeadEngine belum memiliki:

- Cross-app SSO.
- Shared-domain cookie configuration.
- One-time authorization code/token exchange.
- Public versioned API untuk tenant membership.
- Public versioned API untuk user directory, client companies, dan contacts.
- Sales Mission app permission/module.
- API credential contract untuk Sales Mission.

## Tujuan task

Implementasikan sisi LeadEngine untuk integrasi Sales Mission. Jangan mengubah ownership domain. Jangan membuat user/password baru di Sales Mission.

Implementasi harus incremental:

1. Contract dan tests.
2. SSO handoff.
3. Tenant membership API.
4. User/company/contact read API.
5. API documentation dan env example.
6. Lint, typecheck, tests, build.

## Batasan security

- Jangan share `SUPABASE_SERVICE_ROLE_KEY` ke Sales Mission.
- Jangan memberi Sales Mission akses langsung ke database LeadEngine.
- Jangan menerima `active_company` dari client sebagai bukti authorization.
- Validasi user dan membership server-side pada setiap API request.
- Semua redirect target harus allowlist; jangan menerima arbitrary `returnTo`.
- SSO code harus one-time, short-lived, random, dan disimpan dalam bentuk hash.
- SSO code tidak boleh memuat PII atau credential.
- Gunakan HTTPS di production.
- Jangan log access token, refresh token, API key, SSO code, atau password.
- API key Sales Mission harus server-to-server, bukan `NEXT_PUBLIC_*`.
- Tambahkan rate limit untuk endpoint SSO exchange dan API.
- Error response tidak boleh membocorkan detail internal.

## A. SSO contract yang diminta

Pilih dan implementasikan one-time authorization code exchange. Jangan membuat shared Supabase cookie lintas domain sebagai solusi utama.

### A1. Start SSO

```text
GET /api/sso/sales-mission/start?returnTo=https%3A%2F%2F<sales-mission-host>%2Fauth%2Fcallback&state=<opaque-state>
```

Rules:

- Memerlukan LeadEngine session yang valid.
- `returnTo` hanya boleh cocok dengan allowlist environment.
- `state` diteruskan tanpa dipercaya sebagai authorization.
- Validasi user aktif.
- Validasi user memiliki akses ke Sales Mission berdasarkan permission/module.
- Validasi dan ambil tenant context melalui server-side membership resolver.
- Generate one-time code dengan expiry maksimal 60 detik.
- Simpan hash code, user ID, target app, allowed return URI, tenant context, created time, expiry, consumed time.
- Redirect ke `returnTo` dengan `code` dan `state`.

Contoh allowlist env:

```env
SALES_MISSION_SSO_RETURN_URLS=http://localhost:3000/auth/callback
```

Production URL ditambahkan kemudian. Jangan hardcode production secret.

### A2. Exchange SSO code

```text
POST /api/sso/sales-mission/exchange
Authorization: Bearer <server-to-server-client-secret>
Content-Type: application/json
```

Request:

```json
{
  "code": "one-time-code",
  "redirectUri": "http://localhost:3000/auth/callback"
}
```

Response `200`:

```json
{
  "user": {
    "id": "leadengine-auth-user-id",
    "email": "user@example.com",
    "displayName": "User Name",
    "isActive": true
  },
  "memberships": [
    {
      "tenantId": "company-uuid-or-stable-id",
      "tenantName": "Jakarta West",
      "tenantKind": "holding",
      "role": "HOLDING_ADMIN",
      "canViewAllBusinessUnits": true
    }
  ],
  "activeTenantId": "company-uuid-or-stable-id",
  "issuedAt": "2026-07-21T00:00:00.000Z",
  "expiresAt": "2026-07-21T00:01:00.000Z"
}
```

Rules:

- Consume code atomically; second exchange must fail.
- Check expiry, target app, redirect URI, and client credential.
- Return `401` for missing/invalid client credential.
- Return `400` for invalid, expired, consumed, or mismatched code.
- Return `403` for user without Sales Mission access.
- Return common error shape:

```json
{
  "error": {
    "code": "SSO_CODE_INVALID",
    "message": "Authorization code is invalid or expired",
    "details": {}
  }
}
```

Do not return LeadEngine refresh tokens to Sales Mission. The returned short-lived identity payload is for Sales Mission to create its own local session.

### A3. Recommended persistence

Create a dedicated table/migration, for example `app_sso_codes`, with:

- `id`
- `code_hash` unique
- `target_app`
- `user_id`
- `redirect_uri`
- `tenant_context` JSONB or normalized fields
- `expires_at`
- `consumed_at`
- `created_at`

Use a server-side transaction or equivalent atomic update for consume.

## B. Tenant membership API

Sales Mission currently expects a future server-to-server endpoint:

```text
GET /api/v1/tenant-memberships
Authorization: Bearer <Sales-Mission-server-api-key>
X-User-Access-Token: <short-lived-token-from-SSO-or-validated-session>
```

If the SSO exchange response already contains complete memberships, this endpoint can be deferred for the first slice. If implemented, define clearly whether the user token is a signed short-lived app token or a LeadEngine session-derived token. Do not make Sales Mission send LeadEngine refresh tokens.

Response:

```json
{
  "memberships": [],
  "activeTenantId": null,
  "pagination": null
}
```

Membership mapping:

- `companies.is_holding = true` → `tenantKind: "holding"`.
- Other internal business units → `tenantKind: "business_unit"`.
- LeadEngine role/membership mapping must be documented and tested.
- Holding access must be explicit; never infer it from a client-provided cookie.

## C. Read APIs needed by Sales Mission

Implement after SSO contract is stable:

```text
GET /api/v1/users?role=sales&active=true&page=1&pageSize=50
GET /api/v1/users/{userId}
GET /api/v1/client-companies?search=&page=1&pageSize=20
GET /api/v1/client-companies/{companyId}
GET /api/v1/contacts?companyId=&search=&page=1&pageSize=20
GET /api/v1/contacts/{contactId}
```

Rules:

- Server-side tenant authorization on every request.
- Stable JSON response schema.
- Pagination fields: `page`, `pageSize`, `totalItems`, `totalPages`.
- Validate query parameters and IDs at boundary.
- Use common error envelope.
- Read APIs may return snapshot-ready fields only; do not expose unnecessary PII.
- Create endpoints for pending company/contact flows can follow later with idempotency keys.

## D. App access / permission

Add explicit LeadEngine permission or app-module support for Sales Mission. Do not assume every LeadEngine user may access Sales Mission.

Suggested capability:

```text
module: sales_mission
actions: view, create, manage, report, settings
```

At minimum, SSO start must check `sales_mission.view` or equivalent. Document mapping from existing roles and `company_members.user_type`.

## E. Environment variables

Add placeholders only, never real values:

```env
SALES_MISSION_SSO_RETURN_URLS=http://localhost:3000/auth/callback
SALES_MISSION_API_CLIENT_ID=
SALES_MISSION_API_CLIENT_SECRET=
```

Keep client secret server-only. Sales Mission receives the matching server-side secret through its own deployment environment, not in browser code.

## F. Required deliverables

- Migration for one-time SSO codes.
- Versioned route handlers.
- Request/response TypeScript types or schemas.
- Authorization and allowlist helpers.
- Audit logging for SSO issue, exchange success, exchange failure, and denied access. Do not log secrets.
- Unit tests for expiry, replay, redirect allowlist, wrong client, inactive user, no membership, and holding access.
- Integration tests for route status codes and error envelope.
- README/API document explaining local setup.
- `npm run lint` pass.
- `npm run typecheck` pass.
- `npm test` pass.
- `npm run build` pass.

## Important non-goals

- Do not implement Sales Mission business tables in LeadEngine.
- Do not copy `client_companies` or `contacts` into Sales Mission DB.
- Do not share service-role keys.
- Do not edit `D:\Website\Sales Mission` from LeadEngine workspace.
- Do not claim SSO is complete until both applications can perform a real end-to-end exchange.

## Prompt untuk chatbox LeadEngine

```text
Baca file LEADENGINE-AUTH-SSO-HANDOFF.md dulu. Implementasikan sisi LeadEngine untuk shared authentication, one-time SSO authorization-code exchange, app access permission, dan API boundary Sales Mission. Jangan ubah database atau kode Sales Mission. Jangan gunakan direct database access antar aplikasi. Ikuti contract, security rules, route shapes, migration, tests, docs, lint, typecheck, dan build yang tertulis di file. Mulai dengan membaca AGENTS.md dan source-of-truth docs, lalu audit implementasi yang ada. Kerjakan incremental: contract/tests dulu, lalu SSO, lalu tenant API. Jika ada keputusan yang belum aman atau ambigu, berhenti sebelum coding dan jelaskan gap-nya.
```
