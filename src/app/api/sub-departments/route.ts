import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, description, headId, departmentId } = body;

    if (!name || !departmentId) {
      return NextResponse.json({ error: 'Name and Department ID are required' }, { status: 400 });
    }

    const subDepartment = await prisma.subDepartment.create({
      data: {
        name,
        description,
        departmentId: Number(departmentId),
        headId: headId ? Number(headId) : null,
      },
      include: {
        head: true,
        department: true
      }
    });

    return NextResponse.json({ 
      message: 'Sub-Department created successfully', 
      subDepartment 
    });
  } catch (error: any) {
    console.error('Error creating sub-department:', error);
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'A sub-department with this name already exists in this department' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
