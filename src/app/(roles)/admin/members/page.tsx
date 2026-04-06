import React from 'react';
import { Plus, Users } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import AddMemberButton from '@/src/components/admin/AddMemberButton';
import MembersTable from '@/src/components/admin/MembersTable';

export default async function MembersPage() {
  const members = await prisma.user.findMany({
    orderBy: {
      createdAt: 'desc'
    },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      profilePicture: true,
      isActive: true,
      createdAt: true
    }
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Members Directory</h1>
          <p className="text-muted-foreground mt-1">Manage, verify and keep track of all church members across all campuses.</p>
        </div>
        
        <AddMemberButton />
      </div>

      {members.length > 0 ? (
        <MembersTable initialMembers={members} />
      ) : (
        <div className="bg-card border border-border rounded-3xl p-20 flex flex-col items-center justify-center text-center space-y-4">
          <div className="p-6 bg-primary/10 text-primary rounded-2xl shadow-inner">
            <Users size={48} />
          </div>
          <div className="max-w-md space-y-2">
            <h2 className="text-2xl font-bold">No Members Found</h2>
            <p className="text-muted-foreground text-sm">
              It looks like there are no members in the database yet. New registrations from the signup page will automatically appear here.
            </p>
            <div className="pt-4">
              <button className="text-primary font-bold hover:underline">Invite your first member</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
