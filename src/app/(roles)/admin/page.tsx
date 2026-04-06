import React from 'react';
import { prisma } from '@/lib/prisma';
import AdminDashboardClient from './AdminDashboardClient';

export default async function DashboardPage() {
  const userCount = await prisma.user.count();
  
  return <AdminDashboardClient totalMembers={userCount} />;
}
