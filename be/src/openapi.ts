/** OpenAPI 3.0.3 specification for the Team Website Backend API. */
export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Team Website API (PM, BA, FE, BE)",
    version: "1.0.0",
    description:
      "RESTful API phục vụ thông tin tổng quan của team và hồ sơ chi tiết 4 thành viên (PM, BA, FE, BE).",
  },
  servers: [
    {
      url: "http://localhost:8080",
      description: "Local Backend Server",
    },
  ],
  paths: {
    "/api/health": {
      get: {
        summary: "Healthcheck",
        tags: ["System"],
        responses: {
          "200": {
            description: "API is healthy",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/members": {
      get: {
        summary: "Lấy danh sách thành viên (có thể lọc theo vai trò)",
        tags: ["Members"],
        parameters: [
          {
            name: "role",
            in: "query",
            required: false,
            description: "Lọc theo vai trò (All, PM, BA, FE, BE)",
            schema: {
              type: "string",
              enum: ["All", "PM", "BA", "FE", "BE"],
            },
          },
        ],
        responses: {
          "200": {
            description: "Danh sách thành viên và thông tin team",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    team: { $ref: "#/components/schemas/TeamInfo" },
                    items: {
                      type: "array",
                      items: { $ref: "#/components/schemas/TeamMember" },
                    },
                    total: { type: "integer", example: 4 },
                  },
                },
              },
            },
          },
          "400": {
            description: "Vai trò không hợp lệ",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/members/{id}": {
      get: {
        summary: "Lấy hồ sơ chi tiết của một thành viên",
        tags: ["Members"],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "Mã thành viên (vd: pm-01, ba-01, fe-01, be-01)",
            schema: { type: "string", example: "pm-01" },
          },
        ],
        responses: {
          "200": {
            description: "Thông tin chi tiết thành viên",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    item: { $ref: "#/components/schemas/TeamMember" },
                  },
                },
              },
            },
          },
          "404": {
            description: "Không tìm thấy thành viên",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      TeamInfo: {
        type: "object",
        properties: {
          name: { type: "string" },
          slogan: { type: "string" },
          description: { type: "string" },
          contactEmail: { type: "string", format: "email" },
        },
      },
      TeamMember: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          role: { type: "string", enum: ["PM", "BA", "FE", "BE"] },
          roleTitle: { type: "string" },
          avatarUrl: { type: "string", format: "uri" },
          shortBio: { type: "string" },
          skills: { type: "array", items: { type: "string" } },
          experience: { type: "string" },
          featuredProjects: {
            type: "array",
            items: {
              type: "object",
              properties: {
                name: { type: "string" },
                role: { type: "string" },
                description: { type: "string" },
              },
            },
          },
          contactLinks: {
            type: "object",
            properties: {
              email: { type: "string" },
              linkedin: { type: "string" },
              github: { type: "string" },
            },
          },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          error: { type: "string" },
          message: { type: "string" },
        },
      },
    },
  },
} as const;

/** Renders the Swagger UI HTML page pointing to /openapi.json. */
export function renderSwaggerHtml(): string {
  return `<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Team Website API — Swagger UI</title>
    <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script>
      window.ui = SwaggerUIBundle({
        url: "/openapi.json",
        dom_id: "#swagger-ui",
      });
    </script>
  </body>
</html>`;
}
