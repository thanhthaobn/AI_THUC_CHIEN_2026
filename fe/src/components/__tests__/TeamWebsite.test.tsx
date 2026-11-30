import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeroSection } from "@/components/HeroSection";
import { TeamMembersSection } from "@/components/TeamMembersSection";
import seedData from "../../../../docs/data/team-members.seed.json";

describe("FE Team Website UI", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders HeroSection with team name, slogan, and CTA links", () => {
    render(<HeroSection />);

    expect(
      screen.getByRole("heading", { name: /AI Thực Chiến Team/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Build Fast, Ship Clean/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Khám phá thành viên/i })
    ).toHaveAttribute("href", "#team-members");
    expect(
      screen.getByRole("link", { name: /Liên hệ hợp tác/i })
    ).toHaveAttribute("href", "mailto:thanhthao725218@gmail.com");
  });

  it("shows loading state, renders 4 member cards, filters by role, and opens detail modal", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        team: seedData.team,
        items: seedData.members,
        total: seedData.members.length,
      }),
    } as Response);

    render(<TeamMembersSection />);

    expect(
      screen.getByLabelText("Đang tải danh sách thành viên")
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Thanh Thảo")).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledWith("http://localhost:8080/api/members");
    expect(screen.getByText("Minh Anh")).toBeInTheDocument();
    expect(screen.getByText("Hoàng Nam")).toBeInTheDocument();
    expect(screen.getByText("Tuấn Kiệt")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "FE" }));
    expect(screen.getByText("Hoàng Nam")).toBeInTheDocument();
    expect(screen.queryByText("Thanh Thảo")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("Thanh Thảo")).toBeInTheDocument();

    const detailButtons = screen.getAllByRole("button", {
      name: /Xem chi tiết/i,
    });
    fireEvent.click(detailButtons[0]!);

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("Kinh nghiệm")).toBeInTheDocument();
    expect(within(dialog).getByText("Dự án tiêu biểu")).toBeInTheDocument();
    expect(
      within(dialog).getByRole("link", { name: /Email/i })
    ).toHaveAttribute("href", "mailto:thanhthao725218@gmail.com");
  });

  it("displays friendly error state and retries when BE API fails", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockRejectedValueOnce(new Error("Network error"))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          team: seedData.team,
          items: seedData.members,
          total: seedData.members.length,
        }),
      } as Response);

    render(<TeamMembersSection />);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Thử lại/i }));

    await waitFor(() => {
      expect(screen.getByText("Thanh Thảo")).toBeInTheDocument();
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
