import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: departmentIdStr } = await params;
    const departmentId = Number(departmentIdStr);
    const { subDepartmentId, userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (subDepartmentId) {
      // Add user to sub-department
      const subDeptId = Number(subDepartmentId);
      
      // Ensure user is also in the parent department
      await prisma.userDepartment.upsert({
        where: {
          userId_departmentId: { userId, departmentId }
        },
        update: {},
        create: { userId, departmentId }
      });

      const membership = await prisma.userSubDepartment.upsert({
        where: {
          userId_subDepartmentId: { userId, subDepartmentId: subDeptId }
        },
        update: {},
        create: { userId, subDepartmentId: subDeptId }
      });

      return NextResponse.json({ membership, message: 'Member added to sub-department' });
    } else {
      // Add user to department only
      const membership = await prisma.userDepartment.upsert({
        where: {
          userId_departmentId: { userId, departmentId }
        },
        update: {},
        create: { userId, departmentId }
      });

      return NextResponse.json({ membership, message: 'Member added to department' });
    }
  } catch (error: any) {
    console.error('Error adding member:', error);
    return NextResponse.json({ error: 'Internal server error', details: error.message }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: departmentIdStr } = await params;
    const departmentId = Number(departmentIdStr);
    const { userId, subDepartmentId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    if (subDepartmentId) {
      const subDeptId = Number(subDepartmentId);
      await prisma.userSubDepartment.delete({
        where: {
          userId_subDepartmentId: { userId, subDepartmentId: subDeptId }
        }
      });
      return NextResponse.json({ message: 'Member removed from sub-department' });
    } else {
      await prisma.$transaction([
        // If removing from department, also remove from all sub-departments of that department
        prisma.userSubDepartment.deleteMany({
          where: {
            userId,
            subDepartment: { departmentId }
          }
        }),
        prisma.userDepartment.delete({
          where: {
            userId_departmentId: { userId, departmentId }
          }
        })
      ]);
      return NextResponse.json({ message: 'Member removed from department and its sub-departments' });
    }
  } catch (error: any) {
    console.error('Error removing member:', error);
    return NextResponse.json({ error: 'Internal server error', details: error.message }, { status: 500 });
  }
}
