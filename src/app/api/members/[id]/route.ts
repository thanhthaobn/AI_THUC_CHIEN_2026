import { NextRequest, NextResponse } from "next/server";
import { getMemberById } from "@/lib/members-repository";

/**
 * GET /api/members/:id
 * Returns full profile details for a single team member.
 */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const member = getMemberById(id);

  if (!member) {
    return NextResponse.json(
      {
        error: "MEMBER_NOT_FOUND",
        message: `Không tìm thấy thành viên với mã '${id}'.`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json({ item: member }, { status: 200 });
}
