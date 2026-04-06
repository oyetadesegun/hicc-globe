import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Role } from "@prisma/client";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id: departmentIdStr } = await params;
    const departmentId = Number(departmentIdStr);
    const { userId, roleType } = await req.json(); // roleType: 'HEAD' | 'ASSISTANT_HEAD' | 'MEMBER'

    if (!userId || !roleType) {
      return NextResponse.json(
        { error: "User ID and Role Type are required" },
        { status: 400 },
      );
    }

    if (roleType === "HEAD") {
      await prisma.$transaction([
        prisma.department.update({
          where: { id: departmentId },
          data: { head: { connect: { id: userId } } },
        }),
        prisma.user.update({
          where: { id: userId },
          data: { role: Role.DEPT_HEAD },
        }),
      ]);
    } else if (roleType === "ASSISTANT_HEAD") {
      await prisma.$transaction([
        prisma.department.update({
          where: { id: departmentId },
          data: { assistantHead: { connect: { id: userId } } },
        }),
        prisma.user.update({
          where: { id: userId },
          data: { role: Role.ASSISTANT_DEPT_HEAD },
        }),
      ]);
    } else if (roleType === "MEMBER") {
      // Demote logic
      const dept = await prisma.department.findUnique({
        where: { id: departmentId },
      });
      if (dept?.headId === userId) {
        await prisma.$transaction([
          prisma.department.update({
            where: { id: departmentId },
            data: { head: { disconnect: true } },
          }),
          prisma.user.update({
            where: { id: userId },
            data: { role: Role.MEMBER },
          }),
        ]);
      }
      if (dept?.assistantHeadId === userId) {
        await prisma.$transaction([
          prisma.department.update({
            where: { id: departmentId },
            data: { assistantHead: { disconnect: true } },
          }),
          prisma.user.update({
            where: { id: userId },
            data: { role: Role.MEMBER },
          }),
        ]);
      }
    }

    return NextResponse.json({
      message: `User role updated to ${roleType} in department`,
    });
  } catch (error: any) {
    console.error("Error updating department role:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error.message },
      { status: 500 },
    );
  }
}
