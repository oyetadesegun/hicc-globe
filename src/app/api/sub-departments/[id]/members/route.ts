import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: subDeptIdStr } = await params;
    const subDepartmentId = Number(subDeptIdStr);
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Add user to sub-department
    const membership = await prisma.userSubDepartment.upsert({
      where: {
        userId_subDepartmentId: {
          userId,
          subDepartmentId
        }
      },
      update: {},
      create: {
        userId,
        subDepartmentId
      }
    });

    return NextResponse.json({ membership, message: 'Member added to sub-department' });
  } catch (error: any) {
    console.error('Error adding sub-department member:', error);
    return NextResponse.json({ error: 'Internal server error', details: error.message }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: subDeptIdStr } = await params;
    const subDepartmentId = Number(subDeptIdStr);
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    await prisma.userSubDepartment.delete({
      where: {
        userId_subDepartmentId: {
          userId,
          subDepartmentId
        }
      }
    });

    return NextResponse.json({ message: 'Member removed from sub-department' });
  } catch (error: any) {
    console.error('Error removing sub-department member:', error);
    return NextResponse.json({ error: 'Internal server error', details: error.message }, { status: 500 });
  }
}
