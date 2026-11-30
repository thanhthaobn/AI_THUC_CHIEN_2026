# E2E Verification Report: Website Giới Thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Environment:**
- Frontend (`fe/`): `http://localhost:3000`
- Backend (`be/`): `http://localhost:8080`
- Runner: Playwright (`@playwright/test` v1.49.1)

---

## Summary

| Project / Viewport | Spec | Result | Duration |
|---|---|---|---|
| `desktop-chromium` (`1280x800`) | `tests/team-website.spec.ts` | **PASS** | 2.1s |
| `mobile-chromium` (`390x844`) | `tests/team-website.spec.ts` | **PASS** | 2.5s |

**Total:** 2 passed (5.8s) · **Console Errors:** 0

---

## Acceptance Criteria Verified

| Criterion | Verified Behavior | Status |
|---|---|---|
| **AC1: Hero / About Section** | Hiển thị tên team (`AI Thực Chiến Team`), slogan, nút CTA (`#team-members`) và liên hệ (`mailto:thanhthao725218@gmail.com`). | PASS |
| **AC2 & AC4: 4 Members from BE API** | Tải thành công 4 thành viên (`Thanh Thảo` - PM, `Minh Anh` - BA, `Hoàng Nam` - FE, `Tuấn Kiệt` - BE) từ `http://localhost:8080/api/members`. | PASS |
| **AC3: Role Filter** | Lọc theo `FE` chỉ hiển thị `Hoàng Nam`; chọn lại `All` hiển thị đủ 4 thành viên. | PASS |
| **AC2: Member Detail Modal** | Nhấn `Xem chi tiết` mở modal hiển thị `Kinh nghiệm`, `Dự án tiêu biểu`, link `Email`, và đóng modal sạch sẽ. | PASS |
| **AC5: Responsive Layout** | Không tràn ngang (`scrollWidth <= clientWidth`) trên cả Desktop (`1280x800`) và Mobile (`390x844`). | PASS |

## Screenshots Generated
- `e2e/screenshots/desktop-chromium-01-home.png`
- `e2e/screenshots/desktop-chromium-02-detail-modal.png`
- `e2e/screenshots/mobile-chromium-01-home.png`
- `e2e/screenshots/mobile-chromium-02-detail-modal.png`
