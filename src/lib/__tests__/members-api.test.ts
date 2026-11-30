import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { getMemberById, getMembers, getTeamInfo } from "@/lib/members-repository";
import { GET as getMembersRoute } from "@/app/api/members/route";
import { GET as getMemberByIdRoute } from "@/app/api/members/[id]/route";

describe("Members Repository & API Routes", () => {
  it("returns team metadata and all 4 roles (PM, BA, FE, BE)", () => {
    const team = getTeamInfo();
    expect(team.name).toBeTruthy();
    expect(team.contactEmail).toBe("thanhthao725218@gmail.com");

    const members = getMembers();
    expect(members).toHaveLength(4);
    expect(members.map((m) => m.role).sort()).toEqual(["BA", "BE", "FE", "PM"]);
  });

  it("filters members by role in repository and GET /api/members", async () => {
    const req = new NextRequest("http://localhost:3000/api/members?role=FE");
    const res = await getMembersRoute(req);
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.total).toBe(1);
    expect(body.items[0].role).toBe("FE");
  });

  it("returns 400 Bad Request for invalid role query parameter", async () => {
    const req = new NextRequest("http://localhost:3000/api/members?role=QA");
    const res = await getMembersRoute(req);
    expect(res.status).toBe(400);

    const body = await res.json();
    expect(body.error).toBe("INVALID_ROLE");
  });

  it("returns 200 for existing member ID and 404 for unknown ID", async () => {
    expect(getMemberById("pm-01")?.role).toBe("PM");

    const okReq = new NextRequest("http://localhost:3000/api/members/pm-01");
    const okRes = await getMemberByIdRoute(okReq, {
      params: Promise.resolve({ id: "pm-01" }),
    });
    expect(okRes.status).toBe(200);
    const okBody = await okRes.json();
    expect(okBody.item.id).toBe("pm-01");

    const notFoundReq = new NextRequest(
      "http://localhost:3000/api/members/unknown-99"
    );
    const notFoundRes = await getMemberByIdRoute(notFoundReq, {
      params: Promise.resolve({ id: "unknown-99" }),
    });
    expect(notFoundRes.status).toBe(404);
    const notFoundBody = await notFoundRes.json();
    expect(notFoundBody.error).toBe("MEMBER_NOT_FOUND");
  });
});
