import { NextRequest, NextResponse } from "next/server";
import { getMembers, getTeamInfo } from "@/lib/members-repository";
import { RoleSchema } from "@/lib/schemas";

/**
 * GET /api/members
 * Returns team overview and members list, with optional `?role=PM|BA|FE|BE` filter.
 */
export async function GET(request: NextRequest) {
  const roleParam = request.nextUrl.searchParams.get("role");

  if (roleParam && roleParam !== "All") {
    const parsedRole = RoleSchema.safeParse(roleParam);
    if (!parsedRole.success) {
      return NextResponse.json(
        {
          error: "INVALID_ROLE",
          message: `Vai trò '${roleParam}' không hợp lệ. Chỉ chấp nhận: PM, BA, FE, BE.`,
        },
        { status: 400 }
      );
    }

    const items = getMembers(parsedRole.data);
    return NextResponse.json(
      {
        team: getTeamInfo(),
        items,
        total: items.length,
      },
      { status: 200 }
    );
  }

  const items = getMembers();
  return NextResponse.json(
    {
      team: getTeamInfo(),
      items,
      total: items.length,
    },
    { status: 200 }
  );
}
