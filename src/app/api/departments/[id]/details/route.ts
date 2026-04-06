import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { $Enums } from '@prisma/client';

export const dynamic = 'force-dynamic';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = Number(idParam);
    if (isNaN(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    // Use singular Department model
    const departmentData = await prisma.department.findUnique({
      where: { id },
      include: {
        head: true,
        assistantHead: true,
        subDepartments: {
          include: {
            head: true,
            assistantHead: true,
            members: {
              include: {
                user: true
              }
            }
          }
        },
        members: {
          include: {
            user: true
          }
        }
      }
    });

    if (!departmentData) {
      return NextResponse.json({ error: 'Department not found' }, { status: 404 });
    }

    // Fetch events using ChurchEvent model
    let events: any[] = [];
    try {
      events = await prisma.churchEvent.findMany({
        where: { 
          OR: [
            { departmentId: id },
            { subDepartmentId: { in: (departmentData.subDepartments || []).map(sd => sd.id) } }
          ]
        },
        orderBy: { eventDate: 'desc' },
        take: 20,
        include: {
          _count: {
            select: { eventAttendees: true }
          }
        }
      });

      // Format counts for frontend
      events = events.map(e => ({
        ...e,
        _count: {
          attendees: e._count.eventAttendees
        }
      }));
    } catch (e) {
      console.error("Failed to fetch events for department details:", e);
      events = [];
    }

    const department = {
      ...departmentData,
      events
    };

    return NextResponse.json({ department, timestamp: Date.now() });
  } catch (error: any) {
    console.error('Error fetching department details:', error);
    return NextResponse.json({ 
      error: 'Internal server error', 
      details: error?.message || 'Unknown error'
    }, { status: 500 });
  }
}
