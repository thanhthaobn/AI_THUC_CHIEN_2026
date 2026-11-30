# SRS & Sprint Delivery Plan: Website Giới Thiệu Team (PM, BA, FE, BE)

**Version:** 1.0 (MVP)
**Date:** 2026-11-30
**Target GitHub Project:** https://github.com/users/thanhthaobn/projects/1
**Methodology:** `open-sdlc-skills` (`/product-define` → `/architect-design` → `/pm-sprint-delivery`)

---

## 1. Tổng quan SRS (Software Requirements Specification)

### 1.1 Mục tiêu hệ thống
Xây dựng website giới thiệu thông tin tổng quan của team và hồ sơ chi tiết của 4 thành viên (`PM`, `BA`, `FE`, `BE`) nhằm giúp đối tác, khách hàng tiềm năng và nhà tuyển dụng đánh giá nhanh năng lực và liên hệ hợp tác.

### 1.2 Yêu cầu chức năng (Functional Requirements)

| ID | Tên yêu cầu | Mô tả tóm tắt | Mapping AC | Priority |
|----|-------------|---------------|------------|----------|
| **FR-01** | Hero / About Section | Hiển thị tên team, slogan, mô tả ngắn và nút CTA điều hướng xuống danh sách thành viên hoặc khu vực liên hệ. | AC1 | P0 (MVP) |
| **FR-02** | Backend API hồ sơ thành viên | Cung cấp API `GET /api/members` (hỗ trợ `?role=`) và `GET /api/members/:id` với dữ liệu seed cho 4 vai trò `PM`, `BA`, `FE`, `BE`. | AC4 | P0 (MVP) |
| **FR-03** | Danh sách 4 thẻ thành viên | Hiển thị đủ 4 thẻ (`PM`, `BA`, `FE`, `BE`) với: Ảnh đại diện, Họ tên, Vai trò, Bio ngắn, Skill tags; hỗ trợ trạng thái Loading & Error thân thiện. | AC2, AC4 | P0 (MVP) |
| **FR-04** | Lọc theo vai trò (Role Filter) | Bộ lọc `All`, `PM`, `BA`, `FE`, `BE` cập nhật danh sách thành viên hiển thị. | AC3 | P0 (MVP) |
| **FR-05** | Hồ sơ chi tiết & Liên hệ | Nhấn thẻ hoặc nút **Xem chi tiết** mở view chi tiết: kinh nghiệm, dự án tiêu biểu, link liên hệ (`LinkedIn`, `GitHub`, `Email`). | AC2 | P0 (MVP) |
| **FR-06** | Giao diện Responsive | Lưới 2–4 cột trên Desktop, 1 cột trên Mobile, thao tác mượt mà không tràn layout. | AC5 | P0 (MVP) |

### 1.3 Yêu cầu phi chức năng (Non-Functional Requirements)
- **NFR-01 (Hiệu năng):** Tải nhanh trên Desktop & Mobile (mục tiêu LCP < 2.5s).
- **NFR-02 (Khả năng bảo trì):** Dữ liệu thành viên tách biệt qua Backend API, không hardcode cứng trên UI.
- **NFR-03 (Độ tin cậy & Kiểu dữ liệu):** Typed boundaries (TypeScript `strict: true` + Zod validation); xử lý lỗi API không làm vỡ layout.

---

## 2. Sprint Breakdown (theo `/pm-sprint-delivery` — Flow First, Optimize Next)

### Epic (Umbrella)
- **[#1] [EPIC] Website Giới Thiệu Team (PM, BA, FE, BE) — MVP** (`epic`, `sprint`) — https://github.com/thanhthaobn/AI_THUC_CHIEN_2026/issues/1

### Phase 1: Make the Flow Work (Core MVP)
1. **[#2] [BE] Thiết kế schema & API hồ sơ thành viên (`GET /api/members`, `GET /api/members/:id`)** — https://github.com/thanhthaobn/AI_THUC_CHIEN_2026/issues/2
   - Labels: `feature-request`, `size:M`
   - Owner: BE
   - Scope: Schema `TeamMember`, seed data 4 thành viên (`PM`, `BA`, `FE`, `BE`), unit/contract tests.
2. **[#3] [FE] Dựng Hero / About Section & bố cục trang chính** — https://github.com/thanhthaobn/AI_THUC_CHIEN_2026/issues/3
   - Labels: `feature-request`, `size:S`
   - Owner: FE
   - Scope: Tên team, slogan, mô tả ngắn, nút CTA cuộn xuống danh sách thành viên / liên hệ (AC1).
3. **[#4] [FE] Tích hợp API hiển thị danh sách 4 thành viên & trạng thái Loading/Error** — https://github.com/thanhthaobn/AI_THUC_CHIEN_2026/issues/4
   - Labels: `feature-request`, `size:M`
   - Owner: FE
   - Scope: Fetch `GET /api/members`, validate bằng Zod, hiển thị 4 thẻ (`PM`, `BA`, `FE`, `BE`), skeleton loading và error fallback (AC2, AC4). Blocked by: Task 1.
4. **[#5] [FE] Triển khai bộ lọc theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`)** — https://github.com/thanhthaobn/AI_THUC_CHIEN_2026/issues/5
   - Labels: `feature-request`, `size:S`
   - Owner: FE
   - Scope: Filter bar hoạt động chính xác cho `All`, `PM`, `BA`, `FE`, `BE` (AC3). Blocked by: Task 3.
5. **[#6] [FE] Xây dựng trang/modal Xem chi tiết thành viên & liên kết liên hệ** — https://github.com/thanhthaobn/AI_THUC_CHIEN_2026/issues/6
   - Labels: `feature-request`, `size:S`
   - Owner: FE
   - Scope: Hiển thị kinh nghiệm, dự án tiêu biểu, link LinkedIn/GitHub/Email khi nhấn thẻ hoặc nút "Xem chi tiết" (AC2). Blocked by: Task 3.

### Phase 2: Polish & Verification
6. **[#7] [FE/QA] Hoàn thiện Responsive (Desktop 2-4 cột, Mobile 1 cột) & Kiểm thử E2E MVP** — https://github.com/thanhthaobn/AI_THUC_CHIEN_2026/issues/7
   - Labels: `feature-request`, `size:S`, `needs-verification`
   - Owner: FE / QA
   - Scope: Kiểm tra responsive breakpoint, chạy E2E happy-path và nghiệm thu AC1–AC5. Blocked by: Task 2, 4, 5.
7. **[#8] [BA/PM] Chốt 3 câu hỏi mở cho Sprint tiếp theo (Contact Form, Team Projects, Admin UI)** — **DONE (2026-11-30)** — https://github.com/thanhthaobn/AI_THUC_CHIEN_2026/issues/8
   - Labels: `docs`, `size:S`
   - Owner: BA / PM
   - Decisions:
     - **Q1:** Hiển thị trực tiếp Gmail `thanhthao725218@gmail.com` (chưa làm Contact Form ở MVP).
     - **Q2:** Lấy chính profile dự án **Website Giới Thiệu Team (PM, BA, FE, BE)** làm dự án tiêu biểu.
     - **Q3:** Sử dụng dữ liệu mẫu (`docs/data/team-members.seed.json`) dựa trên project hiện tại cho MVP.
