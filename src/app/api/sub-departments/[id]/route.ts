import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/prisma';

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = Number(idParam);
    if (isNaN(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const body = await req.json();
    const { name, description, headId, departmentId } = body;

    const data: any = {};
    if (name !== undefined) data.name = name;
    if (description !== undefined) data.description = description;
    if (departmentId !== undefined) data.departmentId = Number(departmentId);
    if (headId !== undefined) data.headId = headId === null ? null : Number(headId);

    const subDepartment = await prisma.subDepartment.update({
      where: { id },
      data,
      include: {
        head: true,
        department: true
      }
    });

    return NextResponse.json({ 
      message: 'Sub-Department updated successfully', 
      subDepartment 
    });
  } catch (error: any) {
    console.error('Error updating sub-department ERROR:', error);
    return NextResponse.json({ 
      error: 'Internal server error', 
      details: error?.message || 'Unknown error',
      code: error?.code
    }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = Number(idParam);
    if (isNaN(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }
    await prisma.subDepartment.delete({
      where: { id },
    });
    return NextResponse.json({ message: 'Sub-Department deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting sub-department:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
