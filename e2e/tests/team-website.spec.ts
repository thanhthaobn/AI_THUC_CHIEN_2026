import { expect, test } from "@playwright/test";

test.describe("Team Website MVP — E2E Happy Path (AC1–AC5)", () => {
  test("loads team overview, fetches 4 members from BE, filters by role, opens detail modal, and fits viewport", async ({
    page,
  }, testInfo) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto("/");

    // AC1: Hero / About Section
    await expect(
      page.getByRole("heading", { name: /AI Thực Chiến Team/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Khám phá thành viên/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Liên hệ hợp tác/i })
    ).toHaveAttribute("href", "mailto:thanhthao725218@gmail.com");

    // AC2 & AC4: 4 members rendered dynamically from BE API
    await expect(page.getByText("Thanh Thảo")).toBeVisible();
    await expect(page.getByText("Minh Anh")).toBeVisible();
    await expect(page.getByText("Hoàng Nam")).toBeVisible();
    await expect(page.getByText("Tuấn Kiệt")).toBeVisible();

    await page.screenshot({
      path: `screenshots/${testInfo.project.name}-01-home.png`,
      fullPage: true,
    });

    // AC3: Role Filter
    await page.getByRole("button", { name: "FE", exact: true }).click();
    await expect(page.getByText("Hoàng Nam")).toBeVisible();
    await expect(page.getByText("Thanh Thảo")).toHaveCount(0);

    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(page.getByText("Thanh Thảo")).toBeVisible();

    // AC2: Member Detail Modal
    await page
      .getByRole("button", { name: /Xem chi tiết/i })
      .first()
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Kinh nghiệm")).toBeVisible();
    await expect(dialog.getByText("Dự án tiêu biểu")).toBeVisible();
    await expect(
      dialog.getByRole("link", { name: /Email/i })
    ).toHaveAttribute("href", "mailto:thanhthao725218@gmail.com");

    await page.screenshot({
      path: `screenshots/${testInfo.project.name}-02-detail-modal.png`,
    });

    await dialog.getByRole("button", { name: "Đóng" }).click({ force: true });
    await expect(dialog).toHaveCount(0);

    // AC5: No horizontal overflow on Desktop or Mobile
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasHorizontalOverflow).toBe(false);
    expect(consoleErrors).toEqual([]);
  });
});
