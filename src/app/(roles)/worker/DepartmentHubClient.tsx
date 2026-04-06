"use client";

import React, { useState } from 'react';
import { 
  Users, Crown, Calendar, ClipboardCheck, 
  Sparkles, History, Mail, Send, 
  ChevronRight, LayoutDashboard, UserCircle,
  Clock, MapPin, Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ActivityFeed } from '@/src/components/ActivityFeed';

// Mock Data for Fluidity
const USER_MEMBERSHIPS = [
  {
    id: 'm-1',
    deptId: 'choir',
    name: 'Choir & Worship',
    role: 'HEAD',
    description: 'Lead Admin for musical heartbeat.',
    stats: { members: 45, projects: 12, efficiency: '94%' }
  },
  {
    id: 'm-2',
    deptId: 'media',
    name: 'Media Team',
    role: 'MEMBER',
    description: 'Staff Specialist for digital production.',
    stats: { members: 28, projects: 5, efficiency: '88%' }
  },
  {
    id: 'm-3',
    deptId: 'tech',
    name: 'Technical Asst',
    role: 'SUB_HEAD',
    description: 'Managing sound and light operations.',
    stats: { members: 15, projects: 8, efficiency: '91%' }
  }
];

export default function DepartmentHubClient() {
  const [activeMembership, setActiveMembership] = useState(USER_MEMBERSHIPS[0]);
  const isLeader = activeMembership.role === 'HEAD' || activeMembership.role === 'SUB_HEAD';

  return (
    <div className="space-y-8 pb-12">
      {/* Membership Switcher Tabs */}
      <div className="flex flex-wrap gap-2 p-1 bg-muted/30 backdrop-blur-md rounded-2xl w-fit border border-border/50">
        {USER_MEMBERSHIPS.map((m) => (
          <button
            key={m.id}
            onClick={() => setActiveMembership(m)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-tighter transition-all ${
              activeMembership.id === m.id
                ? 'bg-card text-primary shadow-sm ring-1 ring-border/50'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {m.role === 'HEAD' ? <Crown size={14} className="text-amber-500" /> : <UserCircle size={14} />}
            {m.name}
          </button>
        ))}
      </div>

      {/* Department Banner Card */}
      <motion.div 
        key={activeMembership.deptId}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card/40 backdrop-blur-xl border border-border rounded-3xl overflow-hidden shadow-sm"
      >
        <div className="flex flex-col lg:flex-row">
          <div className="p-8 lg:w-2/3 space-y-6">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${isLeader ? 'bg-primary/10 text-primary shadow-inner shadow-primary/10' : 'bg-muted text-muted-foreground'}`}>
                {isLeader ? <Crown size={32} /> : <Users size={32} />}
              </div>
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-3xl font-black tracking-tight">{activeMembership.name}</h1>
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
                    isLeader ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' : 'bg-primary/5 text-primary border-primary/10'
                  }`}>
                    {activeMembership.role === 'HEAD' ? 'Lead Admin' : activeMembership.role === 'SUB_HEAD' ? 'Operation Lead' : 'Staff Specialist'}
                  </span>
                </div>
                <p className="text-muted-foreground font-medium italic mt-1">{activeMembership.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <StatTile label="Dept Members" value={activeMembership.stats.members} />
              <StatTile label="Operation Pipelines" value={activeMembership.stats.projects} />
              <StatTile label="Efficiency" value={activeMembership.stats.efficiency} />
              <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10">
                <p className="text-2xl font-black text-primary">A+</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-primary/60">Unit Status</p>
              </div>
            </div>
          </div>

          <div className="bg-muted/20 lg:w-1/3 p-8 border-l border-border/50 flex flex-col justify-between gap-6">
             <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                  <Sparkles size={12} />
                  Performance Metrics
                </h4>
                <div className="space-y-4">
                  <ProgressIndicator label="Attendance" value={92} color="bg-emerald-500" />
                  <ProgressIndicator label="Task Completion" value={78} color="bg-amber-500" />
                </div>
             </div>
             <button className="flex items-center justify-center gap-2 w-full py-3 bg-background border border-border rounded-xl font-bold text-sm hover:bg-muted transition-colors">
               <History size={16} />
               Operation Archives
             </button>
          </div>
        </div>
      </motion.div>

      {/* Adaptive Dashboard Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           {isLeader ? (
             <>
               {/* Leader Management View */}
               <section className="space-y-4">
                 <div className="flex items-center justify-between">
                   <h3 className="text-xl font-bold flex items-center gap-2">
                     <Users className="text-primary" />
                     Dept Members
                   </h3>
                   <button className="text-sm font-bold text-primary hover:underline">View All</button>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <MemberCard name="Sarah Grace" role="Staff" avatar="SG" />
                    <MemberCard name="John Doe" role="Technician" avatar="JD" />
                 </div>
               </section>

               <section className="space-y-4">
                 <div className="flex items-center justify-between">
                   <h3 className="text-xl font-bold flex items-center gap-2">
                     <ClipboardCheck className="text-primary" />
                     Attendance Audit
                   </h3>
                   <button className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-xs font-bold uppercase tracking-widest">Mark Attendance</button>
                 </div>
                 <div className="bg-card/40 border border-border p-8 rounded-3xl text-center flex flex-col items-center gap-3">
                   <Calendar className="text-muted-foreground/30" size={40} />
                   <p className="text-muted-foreground font-medium italic text-sm font-bold">No sessions logged for today.</p>
                 </div>
               </section>
             </>
           ) : (
             <>
               {/* Member Specialist View */}
               <section className="space-y-4">
                 <h3 className="text-xl font-bold flex items-center gap-2">
                   <Star className="text-primary" />
                   My Assignments
                 </h3>
                 <div className="p-8 bg-card/40 border border-border border-dashed rounded-3xl text-center space-y-2">
                   <p className="font-bold">No active tasks</p>
                   <p className="text-sm text-muted-foreground italic">Check back later for your next assignment.</p>
                 </div>
               </section>

               <section className="space-y-4">
                 <h3 className="text-xl font-bold flex items-center gap-2">
                   <Calendar className="text-primary" />
                   My Schedule
                 </h3>
                 <div className="grid grid-cols-2 gap-4">
                   <ScheduleItem day="Wednesday" time="6:00 PM" label="Rehearsal" />
                   <ScheduleItem day="Sunday" time="7:30 AM" label="Service Flow" />
                 </div>
               </section>
             </>
           )}
        </div>

        <div className="space-y-8">
          <section className="space-y-4">
             <h3 className="text-xl font-bold">Dept News</h3>
             <ActivityFeed />
          </section>
        </div>
      </div>
    </div>
  );
}

function StatTile({ label, value }: { label: string, value: string | number }) {
  return (
    <div className="p-4 rounded-2xl bg-muted/40 border border-border/50 group hover:border-primary/30 transition-all">
      <p className="text-3xl font-black mb-1 group-hover:text-primary transition-colors">{value}</p>
      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{label}</p>
    </div>
  );
}

function ProgressIndicator({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold">{label}</span>
        <span className="font-black text-primary">{value}%</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className={`h-full ${color} rounded-full`}
        />
      </div>
    </div>
  );
}

function MemberCard({ name, role, avatar }: { name: string, role: string, avatar: string }) {
  return (
    <div className="flex items-center justify-between p-4 bg-muted/20 border border-border/50 rounded-2xl hover:bg-muted/40 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
          {avatar}
        </div>
        <div>
          <p className="font-bold text-sm leading-tight">{name}</p>
          <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{role}</p>
        </div>
      </div>
      <button className="p-2 text-muted-foreground hover:bg-muted rounded-lg">
        <Mail size={16} />
      </button>
    </div>
  );
}

function ScheduleItem({ day, time, label }: { day: string, time: string, label: string }) {
  return (
    <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl space-y-2">
      <p className="text-xs font-black uppercase text-primary tracking-widest">{day}</p>
      <div className="space-y-1">
        <p className="text-sm font-bold">{label}</p>
        <p className="text-[10px] text-muted-foreground flex items-center gap-1">
          <Clock size={10} />
          {time}
        </p>
      </div>
    </div>
  );
}
