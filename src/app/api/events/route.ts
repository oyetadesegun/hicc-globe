import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { EventType, RecurrenceType, Day, MonthlyOccurrence } from '@prisma/client';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const departmentId = searchParams.get('departmentId');
    const subDepartmentId = searchParams.get('subDepartmentId');

    const events = await prisma.churchEvent.findMany({
      where: {
        ...(departmentId && { departmentId: Number(departmentId) }),
        ...(subDepartmentId && { subDepartmentId: Number(subDepartmentId) }),
      },
      include: {
        creator: true,
        _count: {
          select: { eventAttendees: true }
        }
      },
      orderBy: { eventDate: 'desc' }
    });

    const formattedEvents = events.map(e => ({
      ...e,
      _count: {
        attendees: e._count.eventAttendees
      }
    }));

    return NextResponse.json({ events: formattedEvents });
  } catch (error: any) {
    console.error('Events GET Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('--- POST /api/events Payload ---', body);

    const { 
      title, description, eventDate, eventTime, 
      location, eventType, departmentId, subDepartmentId, 
      createdBy, isRecurring, recurrenceType, 
      recurringDays, monthlyOccurrence, monthlyDay 
    } = body;

    if (!title?.trim()) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }

    const creatorId = Number(createdBy || 1);

    // Strict Enum Validation using Prisma Types
    const safeEventType = (Object.values(EventType).includes(eventType as EventType) 
      ? eventType as EventType 
      : EventType.Other);

    try {
      const event = await prisma.churchEvent.create({
        data: {
          title: title.trim(),
          description: description?.trim() || null,
          eventDate: eventDate ? new Date(eventDate) : new Date(),
          eventTime: eventTime || null,
          location: location?.trim() || null,
          eventType: safeEventType,
          departmentId: departmentId ? Number(departmentId) : null,
          subDepartmentId: subDepartmentId ? Number(subDepartmentId) : null,
          isRecurring: Boolean(isRecurring),
          recurrenceType: (isRecurring ? (recurrenceType as RecurrenceType) : null),
          recurringDays: (isRecurring && recurrenceType === 'WEEKLY') ? (recurringDays as Day[] || []) : [],
          monthlyOccurrence: (isRecurring && recurrenceType === 'MONTHLY' && monthlyOccurrence) ? (monthlyOccurrence as MonthlyOccurrence) : null,
          monthlyDay: (isRecurring && recurrenceType === 'MONTHLY' && monthlyDay) ? (monthlyDay as Day) : null,
          createdBy: creatorId,
        },
      });

      console.log('--- ChurchEvent Created Successfully ---', event.id);
      return NextResponse.json({ message: 'Event created successfully', event }, { status: 201 });
    } catch (dbError: any) {
      console.error('--- Prisma Database Error (ChurchEvent) ---', dbError);
      return NextResponse.json({ 
        error: 'Database operation failed', 
        details: dbError.message,
        code: dbError.code 
      }, { status: 400 });
    }

  } catch (error: any) {
    console.error('--- Global API Error ---', error);
    return NextResponse.json({ 
      error: 'Malformed request or server error', 
      details: error.message 
    }, { status: 500 });
  }
}