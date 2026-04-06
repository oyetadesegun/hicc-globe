import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userIds, attendanceDate, serviceType, smallGroupId, eventId, markedBy } = body;

    if (!userIds || !Array.isArray(userIds)) {
      return NextResponse.json({ error: 'Invalid userIds' }, { status: 400 });
    }

    const markerId = Number(markedBy || 1);

    const attendanceRecords = await Promise.all(
      userIds.map((userId: number) => 
        prisma.attendance.create({
          data: {
            userId: Number(userId),
            attendanceDate: new Date(attendanceDate || new Date()),
            serviceType: serviceType || 'Event',
            smallGroupId: smallGroupId ? Number(smallGroupId) : null,
            eventId: eventId ? Number(eventId) : null,
            markedBy: markerId,
          }
        })
      )
    );

    return NextResponse.json({ 
      message: `${attendanceRecords.length} attendance records marked successfully`, 
      count: attendanceRecords.length 
    });
  } catch (error: any) {
    console.error('Error marking attendance:', error);
    return NextResponse.json({ error: 'Internal server error', details: error.message }, { status: 500 });
  }
}
