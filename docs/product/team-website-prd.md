# PRD: Website Giới Thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Status:** accepted
**Owner:** Stakeholder / PM
**Repository:** https://github.com/thanhthaobn/AI_THUC_CHIEN_2026
**GitHub Project:** https://github.com/users/thanhthaobn/projects/1
**Source:** `user-story-team-website.md` (analyzed via `open-sdlc-skills/product/define.md`)

---

## Problem

Đối tác, khách hàng tiềm năng và nhà tuyển dụng hiện chưa có một điểm truy cập tập trung, chuyên nghiệp để nắm bắt nhanh năng lực tổng thể của team (gồm 4 vai trò cốt lõi: PM, BA, FE, BE), xem hồ sơ chi tiết từng thành viên và tìm thấy kênh liên hệ hợp tác. Việc gửi CV/hồ sơ rời rạc tốn thời gian tổng hợp, thiếu tính đồng bộ và khó cập nhật khi thông tin dự án hoặc kỹ năng thay đổi.

## Target User

- **Primary:** Khách truy cập (đối tác, khách hàng tiềm năng, nhà tuyển dụng) muốn đánh giá nhanh năng lực của cả team và từng thành viên để quyết định liên hệ hợp tác.
- **Secondary (Internal):** Thành viên team (PM/BA/FE/BE) cần dữ liệu hồ sơ tách khỏi giao diện (quản lý qua Backend API) để dễ dàng cập nhật về sau.

## Success Metrics

| Metric | Baseline | Target |
|--------|----------|--------|
| Tỷ lệ khách truy cập xem chi tiết ít nhất 1 hồ sơ thành viên | unknown — instrument first | ≥ 50% phiên truy cập |
| Thời gian tải trang đầu (LCP trên Mobile/Desktop) | unknown — instrument first | < 2.5s |
| Tỷ lệ hoàn thành luồng tìm thành viên theo vai trò & mở link liên hệ | unknown — instrument first | ≥ 95% không lỗi UI/API |

---

## MVP Scope — The Core Journey

**Core Journey:** Khách truy cập mở website → đọc nhanh định hướng team tại Hero/About và nhấn CTA → xem danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`) → lọc theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`) → nhấn **Xem chi tiết** một thành viên để xem kinh nghiệm, dự án tiêu biểu và nhấn link liên hệ (LinkedIn / GitHub / Email).

### P0 User Stories

#### US-01: Hiển thị tổng quan Team (Hero / About Section)
- **Type label:** `feature-request` | **Size:** `size:S` | **Owner:** FE
- **Story:** As a visitor, I want to see the team's name, slogan, short mission description, and a clear CTA so that I immediately understand who the team is and navigate to the member list or contact area.
- **Acceptance criteria:**
  - [ ] Hiển thị tên team, slogan và mô tả ngắn gọn về định hướng làm việc.
  - [ ] Có nút CTA dẫn xuống danh sách thành viên (`#team-members`) hoặc khu vực liên hệ.
  - [ ] Hiển thị gọn gàng, không tràn khung trên cả Desktop và Mobile.
- **Priority:** P0 (MVP)

#### US-02: Backend API quản lý & cung cấp dữ liệu thành viên
- **Type label:** `feature-request` | **Size:** `size:M` | **Owner:** BE
- **Story:** As a system/frontend client, I want a typed Backend API serving the 4 team members' profiles and details from a data store so that member information is never hardcoded in the UI and can be updated easily.
- **Acceptance criteria:**
  - [ ] `GET /api/members` trả về danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`) với các trường: `id`, `name`, `role`, `avatarUrl`, `shortBio`, `skills[]`, `experience`, `featuredProjects[]`, `contactLinks` (`email`, `linkedin`, `github`).
  - [ ] `GET /api/members?role=<ROLE>` hỗ trợ lọc hoặc trả dữ liệu chuẩn để lọc theo `PM | BA | FE | BE`.
  - [ ] `GET /api/members/:id` trả về hồ sơ chi tiết thành viên; trả `404` có cấu trúc lỗi rõ ràng nếu không tồn tại.
  - [ ] Có seed data chuẩn cho 4 thành viên (PM, BA, FE, BE) và contract test xác nhận schema.
- **Priority:** P0 (MVP)

#### US-03: Danh sách 4 thành viên & Lọc theo vai trò (Team Members & Role Filter)
- **Type label:** `feature-request` | **Size:** `size:M` | **Owner:** FE
- **Story:** As a visitor, I want to view the 4 team member cards and filter them by role (`All`, `PM`, `BA`, `FE`, `BE`) with proper loading and error states so that I can quickly find the role I am interested in.
- **Acceptance criteria:**
  - [ ] Hiển thị đầy đủ 4 thẻ thành viên tương ứng `PM`, `BA`, `FE`, `BE` lấy từ Backend API.
  - [ ] Mỗi thẻ hiển thị tối thiểu: Ảnh đại diện, Họ tên, Vai trò, Giới thiệu ngắn (Bio), Danh sách kỹ năng nổi bật (Tags).
  - [ ] Bộ lọc vai trò hoạt động chính xác với các lựa chọn: `All`, `PM`, `BA`, `FE`, `BE`.
  - [ ] Khi API đang tải hiển thị skeleton/loading; khi API lỗi hiển thị thông báo thân thiện kèm nút thử lại, không vỡ layout.
- **Priority:** P0 (MVP)

#### US-04: Xem hồ sơ chi tiết thành viên & Kênh liên hệ
- **Type label:** `feature-request` | **Size:** `size:S` | **Owner:** FE
- **Story:** As a visitor, I want to click on a team member card (or "Xem chi tiết") to view their full experience, featured projects, and contact links so that I can evaluate their capabilities and reach out.
- **Acceptance criteria:**
  - [ ] Nhấn vào thẻ thành viên hoặc nút **Xem chi tiết** sẽ mở modal/drawer hoặc trang chi tiết thành viên.
  - [ ] Hiển thị đầy đủ: kinh nghiệm làm việc, dự án tiêu biểu, và link liên hệ (`LinkedIn`, `GitHub`, `Email`).
  - [ ] Các link liên hệ mở đúng đích (external link có `rel="noopener noreferrer"`, email dùng `mailto:`).
- **Priority:** P0 (MVP)

#### US-05: Tối ưu Responsive (Desktop & Mobile) & E2E Verification
- **Type label:** `feature-request` | **Size:** `size:S` | **Owner:** FE / QA
- **Story:** As a visitor on either desktop or mobile, I want the layout to adapt cleanly (2–4 columns on desktop, 1 column on mobile) and load fast so that I can browse comfortably on any device.
- **Acceptance criteria:**
  - [ ] Desktop hiển thị dạng lưới 2 hoặc 4 cột cân đối.
  - [ ] Mobile hiển thị dạng 1 cột, nút lọc và nút xem chi tiết dễ chạm/cuộn, không bị tràn ngang.
  - [ ] Đạt pass kiểm thử E2E happy-path cho toàn bộ hành trình MVP.
- **Priority:** P0 (MVP)

---

## Later Phases

- **P1 (Fast Follow):**
  - Form gửi tin nhắn liên hệ trực tiếp trên website (gửi email/webhook cho PM/Team).
  - Mục **Dự án tiêu biểu của Team** (Team Portfolio Showcase) ở cấp độ cả nhóm.
- **P2 (Future):**
  - Trang quản trị (Admin UI) có xác thực để thành viên tự cập nhật hồ sơ mà không cần sửa seed/database.

## Out of Scope (MVP)

- **Hệ thống đăng nhập / Admin CMS:** Tốn thời gian xây dựng auth và phân quyền; ở giai đoạn MVP cập nhật qua database/seed data là đủ để giữ luồng chạy đầu-cuối nhanh nhất.
- **Blog / Tin tức / Tuyển dụng phức tạp:** Không nằm trong mục tiêu giới thiệu nhanh năng lực 4 thành viên.
- **Đa ngôn ngữ (i18n) động:** MVP dùng 1 ngôn ngữ chính (Tiếng Việt, giữ thuật ngữ chuyên môn tiếng Anh như PM, BA, FE, BE, Bio, Tags).

## Decided

| ID | Question | Decision | Decided by |
|----|----------|----------|------------|
| Q1 | Có cần form gửi tin nhắn liên hệ trực tiếp trên web hay chỉ hiển thị link Email/LinkedIn? | Chỉ hiển thị link liên hệ trực tiếp (không làm form ở MVP); hiển thị Gmail `thanhthao725218@gmail.com` (`mailto:thanhthao725218@gmail.com`) cùng LinkedIn/GitHub. | Stakeholder (2026-11-30) |
| Q2 | Có cần thêm mục **Dự án tiêu biểu của Team** ở phiên bản tiếp theo không? | Lấy chính dự án **Website Giới Thiệu Team (PM, BA, FE, BE)** làm profile dự án tiêu biểu của team và thành viên. | Stakeholder (2026-11-30) |
| Q3 | Có cần trang quản trị (Admin) để tự sửa thông tin thành viên hay cập nhật trực tiếp qua database/seed data ở MVP? | Không cần Admin UI ở MVP; sử dụng dữ liệu mẫu (seed data) dựa trên dự án này (`docs/data/team-members.seed.json`). | Stakeholder (2026-11-30) |

## Open Questions & Assumptions

*(Tất cả câu hỏi mở Q1–Q3 cho MVP đã được Stakeholder chốt trong mục Decided ở trên.)*
