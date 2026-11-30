# Architecture Design: Website Giới Thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Status:** draft
**Reference:** `docs/product/team-website-prd.md` (following `open-sdlc-skills/architect/design.md`)

---

## 1. Architectural Overview & Stack

Tuân thủ stack khuyến nghị từ `open-sdlc-skills/architect/design.md` (giảm thiểu số ngôn ngữ, typed ở mọi boundary):

- **Frontend:** **Next.js (App Router) + React + TypeScript + Tailwind CSS**
  - `strict: true` + `noUncheckedIndexedAccess: true`
  - Parse dữ liệu API bằng **zod** tại boundary, không dùng `as` ép kiểu thủ công.
- **Backend API:** **TypeScript (Node.js LTS, ESM)** hoặc **Go** (khuyến nghị **TypeScript** nếu muốn chia sẻ schema `zod` trực tiếp giữa FE và BE trong giai đoạn MVP 1-2 tuần, hoặc **Go** nếu định hướng microservice lâu dài).
  - Cung cấp RESTful JSON API (`/api/members`, `/api/members/:id`) với schema được định nghĩa rõ ràng (OpenAPI / Zod schema).
- **Data Store (MVP):** JSON/SQLite hoặc PostgreSQL seed data được Backend API đọc và phục vụ, tách biệt hoàn toàn khỏi Frontend để không hardcode trên UI.
- **Containerization:** Docker + `docker compose` cho môi trường dev/preview đồng nhất.

---

## 2. Component Layout

```text
[Visitor Browser (Desktop / Mobile)]
        │
        ▼
[Next.js Frontend (React + Tailwind CSS)]
  ├── Hero / About Section (Team Info + CTA)
  ├── Role Filter Bar (All | PM | BA | FE | BE)
  ├── Team Member Grid (4 Cards + Loading/Error States)
  └── Member Detail Modal / Page (Experience, Projects, Contact Links)
        │  (HTTP JSON + Zod Validation)
        ▼
[Backend API Service]
  ├── GET /api/health
  ├── GET /api/members (?role=PM|BA|FE|BE)
  └── GET /api/members/:id
        │
        ▼
[Member Repository / Seed Data Store]
```

---

## 3. Data Model & API Contracts

### Data Model (`TeamMember`)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `string` | Yes | Slug định danh (vd: `pm-01`, `ba-01`, `fe-01`, `be-01`) |
| `name` | `string` | Yes | Họ và tên thành viên |
| `role` | `'PM' \| 'BA' \| 'FE' \| 'BE'` | Yes | Vai trò chính trong team |
| `roleTitle` | `string` | Yes | Tên đầy đủ (vd: `Product Manager`) |
| `avatarUrl` | `string (URL)` | Yes | Đường dẫn ảnh đại diện |
| `shortBio` | `string` | Yes | Giới thiệu ngắn hiển thị trên thẻ |
| `skills` | `string[]` | Yes | Danh sách kỹ năng nổi bật (Tags) |
| `experience` | `string` | Yes | Tóm tắt kinh nghiệm làm việc |
| `featuredProjects` | `Array<{ name: string; description: string; role: string }>` | Yes | Danh sách dự án tiêu biểu |
| `contactLinks` | `{ email?: string; linkedin?: string; github?: string }` | Yes | Kênh liên hệ / portfolio |

### API Endpoints

1. `GET /api/members`
   - Optional query: `?role=PM|BA|FE|BE`
   - Response `200 OK`: `{ items: TeamMember[], total: number }`
   - Response `400 Bad Request` nếu `role` không hợp lệ.
2. `GET /api/members/:id`
   - Response `200 OK`: `{ item: TeamMember }`
   - Response `404 Not Found`: `{ error: "MEMBER_NOT_FOUND", message: "..." }`

---

## 4. TDD Test Strategy

- **Backend Unit & Contract Tests:**
  - Kiểm tra repository trả về đủ 4 vai trò (`PM`, `BA`, `FE`, `BE`).
  - Kiểm tra filter theo `role` hợp lệ và trả `400` với `role` không hợp lệ.
  - Kiểm tra `GET /api/members/:id` trả `200` khi tồn tại và `404` khi không tồn tại.
- **Frontend Unit & Component Tests (Vitest + React Testing Library):**
  - Render 4 thẻ thành viên từ mocked API response.
  - Kiểm tra trạng thái Loading (skeleton) và Error (thông báo thân thiện + nút Retry).
  - Kiểm tra Role Filter (`All`, `PM`, `BA`, `FE`, `BE`) cập nhật đúng danh sách hiển thị.
  - Kiểm tra mở chi tiết thành viên hiển thị kinh nghiệm, dự án tiêu biểu và link liên hệ.
- **Type Check Gate:** `tsc --noEmit` chạy trong CI như một test gate bắt buộc.
- **E2E Happy Path (`/qa-e2e-test`):**
  - Mở trang trên Desktop & Mobile viewport → nhấn CTA → lọc từng vai trò → mở chi tiết 1 thành viên → xác nhận không có console error.
