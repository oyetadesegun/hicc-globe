import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Role } from '@prisma/client';

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: subDeptIdStr } = await params;
    const subDepartmentId = Number(subDeptIdStr);
    const { userId, roleType } = await req.json(); // roleType: 'HEAD' | 'ASSISTANT_HEAD' | 'MEMBER'

    if (!userId || !roleType) {
      return NextResponse.json({ error: 'User ID and Role Type are required' }, { status: 400 });
    }

    if (roleType === 'HEAD') {
      await prisma.$transaction([
        prisma.subDepartment.update({
          where: { id: subDepartmentId },
          data: { head: { connect: { id: userId } } }
        }),
        prisma.user.update({
          where: { id: userId },
          data: { role: Role.SUB_DEPT_HEAD }
        })
      ]);
    } else if (roleType === 'ASSISTANT_HEAD') {
      await prisma.$transaction([
        prisma.subDepartment.update({
          where: { id: subDepartmentId },
          data: { assistantHead: { connect: { id: userId } } }
        }),
        prisma.user.update({
          where: { id: userId },
          data: { role: Role.ASSISTANT_SUB_DEPT_HEAD }
        })
      ]);
    } else if (roleType === 'MEMBER') {
       // Demote logic
       const subDept = await prisma.subDepartment.findUnique({ where: { id: subDepartmentId } });
       if (subDept?.headId === userId) {
         await prisma.$transaction([
           prisma.subDepartment.update({
             where: { id: subDepartmentId },
             data: { head: { disconnect: true } }
           }),
           prisma.user.update({
             where: { id: userId },
             data: { role: Role.MEMBER }
           })
         ]);
       }
       if (subDept?.assistantHeadId === userId) {
         await prisma.$transaction([
           prisma.subDepartment.update({
             where: { id: subDepartmentId },
             data: { assistantHead: { disconnect: true } }
           }),
           prisma.user.update({
             where: { id: userId },
             data: { role: Role.MEMBER }
           })
         ]);
       }
    }

    return NextResponse.json({ message: `User role updated to ${roleType} in sub-department` });
  } catch (error: any) {
    console.error('Error updating sub-department role:', error);
    return NextResponse.json({ error: 'Internal server error', details: error.message }, { status: 500 });
  }
}
