import type { IncomingMessage, ServerResponse } from "node:http";
import { describe, expect, it } from "vitest";
import { handleRequest } from "../app.js";
import { getMemberById, getMembers, getTeamInfo } from "../repository.js";

function invokeHandler(method: string, url: string): {
  status: number;
  body: Record<string, unknown>;
} {
  let statusCode = 200;
  let rawBody = "";

  const req = { method, url } as IncomingMessage;
  const res = {
    writeHead(status: number) {
      statusCode = status;
      return res;
    },
    end(chunk?: string) {
      if (chunk) {
        rawBody += chunk;
      }
      return res;
    },
  } as unknown as ServerResponse;

  handleRequest(req, res);
  return {
    status: statusCode,
    body: rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : {},
  };
}

describe("BE Members Repository & HTTP API", () => {
  it("returns team metadata and all 4 roles (PM, BA, FE, BE)", () => {
    const team = getTeamInfo();
    expect(team.name).toBeTruthy();
    expect(team.contactEmail).toBe("thanhthao725218@gmail.com");

    const members = getMembers();
    expect(members).toHaveLength(4);
    expect(members.map((m) => m.role).sort()).toEqual(["BA", "BE", "FE", "PM"]);
  });

  it("GET /api/members?role=FE returns only FE member", () => {
    const res = invokeHandler("GET", "/api/members?role=FE");
    expect(res.status).toBe(200);

    const items = res.body.items as Array<{ role: string }>;
    expect(res.body.total).toBe(1);
    expect(items[0]?.role).toBe("FE");
  });

  it("GET /api/members?role=QA returns 400 Bad Request", () => {
    const res = invokeHandler("GET", "/api/members?role=QA");
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("INVALID_ROLE");
  });

  it("GET /api/members/:id returns 200 for valid ID and 404 for unknown ID", () => {
    expect(getMemberById("pm-01")?.role).toBe("PM");

    const okRes = invokeHandler("GET", "/api/members/pm-01");
    expect(okRes.status).toBe(200);
    expect((okRes.body.item as { id: string }).id).toBe("pm-01");

    const notFoundRes = invokeHandler("GET", "/api/members/unknown-99");
    expect(notFoundRes.status).toBe(404);
    expect(notFoundRes.body.error).toBe("MEMBER_NOT_FOUND");
  });

  it("GET /openapi.json returns OpenAPI 3.0.3 spec and /docs serves Swagger UI", () => {
    const specRes = invokeHandler("GET", "/openapi.json");
    expect(specRes.status).toBe(200);
    expect(specRes.body.openapi).toBe("3.0.3");

    let statusCode = 200;
    let html = "";
    const req = { method: "GET", url: "/docs" } as IncomingMessage;
    const res = {
      writeHead(status: number) {
        statusCode = status;
        return res;
      },
      end(chunk?: string) {
        if (chunk) html += chunk;
        return res;
      },
    } as unknown as ServerResponse;

    handleRequest(req, res);
    expect(statusCode).toBe(200);
    expect(html).toContain("SwaggerUIBundle");
  });
});
