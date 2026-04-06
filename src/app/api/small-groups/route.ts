import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const smallGroups = await prisma.smallGroup.findMany();
    return NextResponse.json({ smallGroups });
  } catch (error) {
    console.error('Error fetching small groups:', error);
    return NextResponse.json({ error: 'Failed to fetch small groups' }, { status: 500 });
  }
}
