import type { IncomingMessage, ServerResponse } from "node:http";
import { openApiSpec, renderSwaggerHtml } from "./openapi.js";
import { getMemberById, getMembers, getTeamInfo } from "./repository.js";
import { RoleSchema } from "./schemas.js";

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

/** Core HTTP request handler for the Team Website Backend API. */
export function handleRequest(req: IncomingMessage, res: ServerResponse): void {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  const url = new URL(req.url ?? "/", "http://localhost");
  const pathname = url.pathname;

  if (req.method === "GET" && pathname === "/openapi.json") {
    sendJson(res, 200, openApiSpec);
    return;
  }

  if (req.method === "GET" && (pathname === "/docs" || pathname === "/swagger")) {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
    });
    res.end(renderSwaggerHtml());
    return;
  }

  if (req.method === "GET" && pathname === "/api/health") {
    sendJson(res, 200, { status: "ok" });
    return;
  }

  if (req.method === "GET" && pathname === "/api/members") {
    const roleParam = url.searchParams.get("role");

    if (roleParam && roleParam !== "All") {
      const parsedRole = RoleSchema.safeParse(roleParam);
      if (!parsedRole.success) {
        sendJson(res, 400, {
          error: "INVALID_ROLE",
          message: `Vai trò '${roleParam}' không hợp lệ. Chỉ chấp nhận: PM, BA, FE, BE.`,
        });
        return;
      }

      const items = getMembers(parsedRole.data);
      sendJson(res, 200, {
        team: getTeamInfo(),
        items,
        total: items.length,
      });
      return;
    }

    const items = getMembers();
    sendJson(res, 200, {
      team: getTeamInfo(),
      items,
      total: items.length,
    });
    return;
  }

  if (req.method === "GET" && pathname.startsWith("/api/members/")) {
    const id = decodeURIComponent(pathname.slice("/api/members/".length));
    if (!id || id.includes("/")) {
      sendJson(res, 404, {
        error: "NOT_FOUND",
        message: "Endpoint không tồn tại.",
      });
      return;
    }

    const member = getMemberById(id);
    if (!member) {
      sendJson(res, 404, {
        error: "MEMBER_NOT_FOUND",
        message: `Không tìm thấy thành viên với mã '${id}'.`,
      });
      return;
    }

    sendJson(res, 200, { item: member });
    return;
  }

  sendJson(res, 404, {
    error: "NOT_FOUND",
    message: "Endpoint không tồn tại.",
  });
}
