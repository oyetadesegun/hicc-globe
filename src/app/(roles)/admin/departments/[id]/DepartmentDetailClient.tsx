"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, LayoutGrid, Calendar, ClipboardCheck, 
  ChevronLeft, MoreVertical, Shield, 
  MapPin, Clock, Plus, Loader2,
  TrendingUp, UserPlus, Mail, Phone,
  ArrowRight, Info, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import MembersTable from '@/src/components/admin/MembersTable';
import CreateDepartment from '@/src/components/admin/CreateDepartment';
import CreateEventModal from '@/src/components/admin/CreateEventModal';
import AddDepartmentMemberModal from '@/src/components/admin/AddDepartmentMemberModal';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  profilePicture: string | null;
  isActive: boolean;
  createdAt: string;
}

interface DepartmentDetail {
  id: number;
  name: string;
  description: string | null;
  head: User | null;
  assistantHead: User | null;
  members: { user: User }[];
  subDepartments: {
    id: number;
    name: string;
    head: User | null;
    assistantHead: User | null;
    members: { user: User }[];
  }[];
  events: any[];
}

export default function DepartmentDetailClient({ id }: { id: number }) {
  const router = useRouter();
  const [department, setDepartment] = useState<DepartmentDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'workforce' | 'structure' | 'attendance' | 'events'>('overview');
  const [isSubDeptModalOpen, setIsSubDeptModalOpen] = useState(false);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [selectedSubDeptId, setSelectedSubDeptId] = useState<number | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [presentUserIds, setPresentUserIds] = useState<Set<number>>(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAddMemberModalOpen, setIsAddMemberModalOpen] = useState(false);

  const fetchDetails = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/departments/${id}/details`);
      const data = await res.json();
      if (res.ok) {
        setDepartment(data.department);
      }
    } catch (err) {
      console.error("Failed to fetch department details:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const toggleAttendance = (userId: number) => {
    const newPresent = new Set(presentUserIds);
    if (newPresent.has(userId)) {
      newPresent.delete(userId);
    } else {
      newPresent.add(userId);
    }
    setPresentUserIds(newPresent);
  };

  const allMembers = useMemo(() => {
    if (!department) return [];
    
    const directMembers = department.members.map(m => ({
      ...m.user,
      department: department.name,
      association: 'Direct'
    }));

    const subDeptMembers = department.subDepartments.flatMap(sd => 
      sd.members.map(m => ({
        ...m.user,
        department: sd.name,
        association: 'Sub-Dept'
      }))
    );

    const memberMap = new Map();
    [...directMembers, ...subDeptMembers].forEach(m => {
      if (selectedSubDeptId) {
        const isInSubDept = department.subDepartments.find(sd => sd.id === selectedSubDeptId)?.members.some(sm => sm.user.id === m.id);
        if (!isInSubDept) return;
      }

      if (!memberMap.has(m.id)) {
        memberMap.set(m.id, m);
      }
    });

    return Array.from(memberMap.values());
  }, [department, selectedSubDeptId]);

  const focusedSubDept = useMemo(() => {
    if (!selectedSubDeptId || !department) return null;
    return department.subDepartments.find(sd => sd.id === selectedSubDeptId);
  }, [selectedSubDeptId, department]);

  const filteredEvents = useMemo(() => {
    if (!department) return [];
    const events = department.events || [];
    if (!selectedSubDeptId) return events;
    return events.filter(e => e.subDepartmentId === selectedSubDeptId);
  }, [department, selectedSubDeptId]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-4">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="text-sm font-black uppercase tracking-widest text-muted-foreground">Initializing Management Portal...</p>
      </div>
    );
  }

  if (!department) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6">
        <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center text-red-500">
          <Info size={40} />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-black">Department not found</h2>
          <p className="text-muted-foreground mt-2">The requested administrative unit does not exist or has been relocated.</p>
        </div>
        <button 
          onClick={() => router.push('/admin/departments')}
          className="flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest"
        >
          <ChevronLeft size={18} /> Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <CreateEventModal 
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        onSuccess={fetchDetails}
        departmentId={department.id}
        subDepartmentId={selectedSubDeptId || undefined}
      />

      <AddDepartmentMemberModal 
        isOpen={isAddMemberModalOpen}
        onClose={() => setIsAddMemberModalOpen(false)}
        onSuccess={fetchDetails}
        departmentId={department.id}
        subDepartmentId={selectedSubDeptId || undefined}
        unitName={selectedSubDeptId ? focusedSubDept?.name || 'Sub-Department' : department.name}
      />

      {/* Navigation & Header */}
      <div className="bg-card border-b border-border sticky top-0 z-40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 md:gap-6">
            <div className="flex items-center gap-4 md:gap-6">
              <button 
                onClick={() => router.back()}
                className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-muted/50 flex items-center justify-center hover:bg-muted transition-all border border-border shrink-0"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-3 mb-0.5">
                  <h1 className="text-xl md:text-3xl font-black tracking-tight truncate">{department.name}</h1>
                  <span className="shrink-0 px-2 md:px-3 py-0.5 md:py-1 bg-primary/10 text-primary rounded-lg text-[8px] md:text-[10px] font-black uppercase tracking-widest border border-primary/20">
                    Active Unit
                  </span>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground font-medium flex items-center gap-2 truncate">
                  <Shield size={12} className="text-primary shrink-0" /> 
                  <span className="truncate">Managed by {department.head ? `${department.head.firstName} ${department.head.lastName}` : 'Unassigned'}</span>
                </p>
                {department.assistantHead && (
                  <p className="text-[10px] text-muted-foreground font-bold flex items-center gap-2 mt-0.5 truncate italic">
                    <Sparkles size={10} className="text-indigo-400 shrink-0" />
                    <span className="truncate text-indigo-400/80">Assisted by {department.assistantHead.firstName} {department.assistantHead.lastName}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 bg-muted/30 p-1.5 rounded-[1.25rem] border border-border/50 overflow-x-auto no-scrollbar scroll-smooth">
              <TabButton 
                active={activeTab === 'overview'} 
                onClick={() => setActiveTab('overview')} 
                icon={<LayoutGrid size={14} />} 
                label="Overview" 
              />
              {!selectedSubDeptId && (
                <TabButton 
                  active={activeTab === 'structure'} 
                  onClick={() => setActiveTab('structure')} 
                  icon={<Shield size={14} />} 
                  label="Structure" 
                />
              )}
              <TabButton 
                active={activeTab === 'workforce'} 
                onClick={() => setActiveTab('workforce')} 
                icon={<Users size={14} />} 
                label="Workforce" 
              />
              <TabButton 
                active={activeTab === 'attendance'} 
                onClick={() => setActiveTab('attendance')} 
                icon={<ClipboardCheck size={14} />} 
                label="Attendance" 
              />
              <TabButton 
                active={activeTab === 'events'} 
                onClick={() => setActiveTab('events')} 
                icon={<Calendar size={14} />} 
                label="Events" 
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 mt-10">
        {/* Focused Unit Header if selected */}
        {selectedSubDeptId && (
          <div className="mb-10 p-6 bg-primary/5 border border-primary/20 rounded-[2.5rem] flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                <Shield size={32} />
              </div>
              <div>
                <h4 className="font-black text-xl uppercase tracking-tight">{focusedSubDept?.name}</h4>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest mt-1">Focused Sub-Department View</p>
              </div>
            </div>
            <button 
              onClick={() => setSelectedSubDeptId(null)}
              className="text-[10px] font-black uppercase tracking-widest px-6 py-3 bg-background border border-border rounded-2xl hover:bg-muted transition-all shadow-sm"
            >
              Clear Filter & Return to Parent
            </button>
          </div>
        )}

        <div className="min-h-[60vh]">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-10"
              >
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-10">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-card border border-border p-8 rounded-[2.5rem] shadow-sm group hover:border-primary transition-all duration-500">
                       <QuickStat label="Total Workforce" value={String(allMembers.length)} icon={<Users className="text-primary" />} />
                    </div>
                    <div className="bg-card border border-border p-8 rounded-[2.5rem] shadow-sm group hover:border-emerald-500 transition-all duration-500">
                       <QuickStat label="Active Events" value={String(filteredEvents.length)} icon={<Calendar className="text-emerald-500" />} />
                    </div>
                    <div className="bg-card border border-border p-8 rounded-[2.5rem] shadow-sm group hover:border-purple-500 transition-all duration-500">
                       <QuickStat label="Avg Attendance" value="84%" icon={<TrendingUp className="text-purple-500" />} />
                    </div>
                  </div>

                  {/* Summary Card */}
                  <div className="bg-card border border-border rounded-[3rem] overflow-hidden shadow-xl">
                    <div className="p-10 border-b border-border bg-muted/20">
                      <h3 className="text-xl font-black tracking-tight mb-2 uppercase italic text-primary">Strategic Mandate</h3>
                      <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                        {department.description || "Driving excellence and organizational growth through dedicated ministry segments and workforce coordination."}
                      </p>
                    </div>
                    <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div>
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-6">Core Objectives</h4>
                        <ul className="space-y-4">
                          <ObjectiveItem text="Enhance member engagement through targeted events" />
                          <ObjectiveItem text="Optimize sub-departmental structural flow" />
                          <ObjectiveItem text="Maintain real-time attendance verification" />
                        </ul>
                      </div>
                      <div className="bg-muted/30 rounded-3xl p-8 border border-border/50">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Primary Head</h4>
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20">
                            {department.head?.firstName?.[0] || '?'}{department.head?.lastName?.[0] || '?'}
                          </div>
                          <div>
                            <p className="font-black text-base">{department.head ? `${department.head.firstName} ${department.head.lastName}` : 'Unassigned'}</p>
                            <p className="text-xs text-muted-foreground font-medium">{department.head?.email}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-6">
                           <button className="flex-1 py-3 rounded-xl bg-background border border-border text-[10px] font-black uppercase tracking-widest hover:bg-muted transition-all">Message</button>
                           <button className="flex-1 py-3 rounded-xl bg-background border border-border text-[10px] font-black uppercase tracking-widest hover:bg-muted transition-all">Profile</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                  <div className="bg-card border border-border rounded-[2.5rem] p-8 shadow-sm">
                    <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-8 flex items-center gap-2">
                       <TrendingUp size={16} /> Recent Activity
                    </h3>
                    <div className="space-y-8">
                      <ActivityItem 
                        title="Attendance Logged" 
                        time="2 hours ago" 
                        description="Sarrah J. marked attendance for Midweek Rehearsal" 
                        icon={<ClipboardCheck size={14} />} 
                        color="bg-emerald-500"
                      />
                      <ActivityItem 
                        title="New Member Joined" 
                        time="Yesterday" 
                        description="John Doe joined the Instrumentalists sub-department" 
                        icon={<UserPlus size={14} />} 
                        color="bg-blue-500"
                      />
                      <ActivityItem 
                        title="Event Created" 
                        time="2 days ago" 
                        description="Worship Night 2024 has been scheduled" 
                        icon={<Calendar size={14} />} 
                        color="bg-purple-500"
                      />
                    </div>
                    <button className="w-full mt-8 py-3 rounded-2xl bg-muted/40 hover:bg-muted text-xs font-black uppercase tracking-widest transition-all">
                      View Audit Log
                    </button>
                  </div>

                  <div className="bg-linear-to-br from-primary to-indigo-700 rounded-[2rem] p-8 text-white shadow-2xl shadow-primary/20 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                    <div className="relative z-10">
                      <h3 className="text-xl font-bold mb-2">Grow Structure</h3>
                      <p className="text-white/70 text-xs font-medium mb-8 leading-relaxed">
                        Expand the impact of {department.name} by adding new specialized sub-units.
                      </p>
                      <button 
                        onClick={() => setIsSubDeptModalOpen(true)}
                        className="w-full bg-white text-primary py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 transition-all active:scale-95"
                      >
                        New Sub-Department
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'workforce' && (
              <motion.div 
                key="workforce"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between bg-card border border-border p-6 rounded-[2rem] shadow-sm">
                  <div>
                    <h3 className="text-xl font-black tracking-tight">{selectedSubDeptId ? focusedSubDept?.name : department.name} Workforce</h3>
                    <p className="text-xs text-muted-foreground font-black uppercase tracking-widest mt-1">Manage unit members and leadership</p>
                  </div>
                  <button 
                    onClick={() => setIsAddMemberModalOpen(true)}
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-all active:scale-95"
                  >
                    <UserPlus size={16} /> Add Member
                  </button>
                </div>

                <MembersTable 
                  initialMembers={allMembers as any} 
                  headId={selectedSubDeptId ? focusedSubDept?.head?.id : department.head?.id}
                  assistantHeadId={selectedSubDeptId ? focusedSubDept?.assistantHead?.id : department.assistantHead?.id}
                  onPromoteToLeader={async (member) => {
                    const endpoint = selectedSubDeptId ? `/api/sub-departments/${selectedSubDeptId}/roles` : `/api/departments/${department.id}/roles`;
                    const res = await fetch(endpoint, {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ userId: member.id, roleType: 'HEAD' })
                    });
                    if (res.ok) fetchDetails();
                  }}
                  onPromoteToAssistantLeader={async (member) => {
                    const endpoint = selectedSubDeptId ? `/api/sub-departments/${selectedSubDeptId}/roles` : `/api/departments/${department.id}/roles`;
                    const res = await fetch(endpoint, {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ userId: member.id, roleType: 'ASSISTANT_HEAD' })
                    });
                    if (res.ok) fetchDetails();
                  }}
                  onDemoteToMember={async (member) => {
                    const endpoint = selectedSubDeptId ? `/api/sub-departments/${selectedSubDeptId}/roles` : `/api/departments/${department.id}/roles`;
                    const res = await fetch(endpoint, {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ userId: member.id, roleType: 'MEMBER' })
                    });
                    if (res.ok) fetchDetails();
                  }}
                  onRemoveMember={async (member) => {
                    if (!confirm(`Are you sure you want to remove ${member.firstName} from this unit?`)) return;
                    const endpoint = `/api/departments/${department.id}/members`;
                    const res = await fetch(endpoint, {
                      method: 'DELETE',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ 
                        userId: member.id,
                        subDepartmentId: selectedSubDeptId || undefined
                      })
                    });
                    if (res.ok) fetchDetails();
                  }}
                />
              </motion.div>
            )}

            {activeTab === 'structure' && (
              <motion.div 
                key="structure"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {department.subDepartments.map((sub, idx) => (
                  <BuildingCard 
                    key={sub.id} 
                    id={sub.id}
                    name={sub.name}
                    description={""}
                    members={sub.members}
                    head={sub.head}
                    index={idx} 
                    setSelectedSubDeptId={setSelectedSubDeptId}
                    setActiveTab={setActiveTab}
                  />
                ))}
                <button 
                  onClick={() => setIsSubDeptModalOpen(true)}
                  className="bg-muted/10 border border-dashed border-border/50 rounded-3xl p-12 flex flex-col items-center justify-center gap-4 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <div className="w-16 h-16 rounded-full bg-muted/40 flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-white transition-all">
                    <Plus size={32} />
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-foreground">New Unit</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Add Sub-Department</p>
                  </div>
                </button>
              </motion.div>
            )}

            {activeTab === 'attendance' && (
              <motion.div 
                key="attendance"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 lg:grid-cols-4 gap-8"
              >
                {/* Sidebar: Configuration */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="bg-card/40 border border-border rounded-3xl p-6 space-y-6 shadow-sm">
                    <h3 className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                      <ClipboardCheck size={16} />
                      Log Settings
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Target Event</label>
                        <select 
                          value={selectedEvent}
                          onChange={(e) => setSelectedEvent(e.target.value)}
                          className="w-full px-4 py-3 bg-muted/20 border border-border rounded-xl text-sm font-bold outline-none focus:ring-4 focus:ring-primary/10 transition-all cursor-pointer shadow-inner"
                        >
                          <option value="">Select an event...</option>
                          {filteredEvents.map(e => (
                            <option key={e.id} value={e.id}>
                              {e.title} {e.isRecurring ? 
                                `(${e.recurrenceType === 'WEEKLY' ? (e.recurringDays || []).map((d: string) => d.slice(0,3)).join(', ') : `${e.monthlyOccurrence} ${e.monthlyDay}`})` : 
                                `(${new Date(e.eventDate).toLocaleDateString()})`}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Service Date</label>
                        <input 
                          type="date" 
                          defaultValue={new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-3 bg-muted/20 border border-border rounded-xl font-bold text-xs outline-none focus:ring-4 focus:ring-primary/10 transition-all cursor-pointer" 
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border/50">
                      <div className="flex items-center justify-between text-xs font-bold mb-4">
                        <span className="text-muted-foreground">Marking for:</span>
                        <span className="text-primary">{allMembers.length} Members</span>
                      </div>
                      <button 
                        disabled={!selectedEvent || presentUserIds.size === 0 || isSubmitting}
                        onClick={async () => {
                          setIsSubmitting(true);
                          try {
                            const res = await fetch('/api/attendance', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                eventId: Number(selectedEvent),
                                userIds: Array.from(presentUserIds),
                                markedBy: 1, // TODO: Get from session
                                notes: `Attendance for ${selectedSubDeptId ? focusedSubDept?.name : department?.name}`
                              })
                            });
                            if (res.ok) {
                              alert("Attendance logged successfully!");
                              setPresentUserIds(new Set());
                              setSelectedEvent('');
                            }
                          } catch (err) {
                            console.error(err);
                          } finally {
                            setIsSubmitting(false);
                          }
                        }}
                        className="w-full bg-primary text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
                      >
                        {isSubmitting ? <Loader2 size={16} className="animate-spin mx-auto" /> : "Submit Verified Log"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Member List */}
                <div className="lg:col-span-3 space-y-4">
                  <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
                    <div className="p-8 border-b border-border bg-muted/20 flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-black tracking-tight">{selectedSubDeptId ? focusedSubDept?.name : department?.name} Checklist</h3>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mt-1">Mark present members for verification</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-4 py-2 rounded-full">
                          {allMembers.length} Potential Attendees
                        </span>
                      </div>
                    </div>
                    <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
                      {allMembers.map((member) => (
                        <div 
                          key={member.id} 
                          onClick={() => toggleAttendance(member.id)}
                          className={`flex items-center justify-between p-4 border rounded-2xl cursor-pointer transition-all ${presentUserIds.has(member.id) ? 'bg-primary/5 border-primary/30 shadow-sm' : 'bg-muted/10 border-border/50 hover:bg-muted/20'}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center font-bold text-xs uppercase">
                              {member.firstName[0]}{member.lastName[0]}
                            </div>
                            <div>
                              <p className="font-bold text-sm leading-tight">{member.firstName} {member.lastName}</p>
                              <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{member.association}</p>
                            </div>
                          </div>
                          <div className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${presentUserIds.has(member.id) ? 'bg-primary border-primary text-white' : 'border-border bg-background'}`}>
                            {presentUserIds.has(member.id) && <ClipboardCheck size={14} />}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'events' && (
              <motion.div 
                key="events"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-10"
              >
                <div className="bg-card border border-border p-10 rounded-[3rem] shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Calendar size={120} />
                  </div>
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div>
                      <h2 className="text-3xl font-black tracking-tight mb-2">Event Coordination</h2>
                      <p className="text-muted-foreground font-medium text-sm">Schedule and manage unit-specific gatherings and rehearsals.</p>
                    </div>
                    <button 
                      onClick={() => setIsEventModalOpen(true)}
                      className="flex items-center justify-center gap-3 bg-primary text-white px-10 py-4 rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all"
                    >
                      <Plus size={20} />
                      <span>Create New Event</span>
                    </button>
                  </div>
                </div>

                {filteredEvents.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {filteredEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-muted/20 border border-dashed border-border rounded-[3rem] py-40 text-center">
                    <Calendar size={64} className="mx-auto text-muted-foreground/20 mb-6" />
                    <h3 className="text-xl font-black text-muted-foreground/60 italic">No scheduled events found</h3>
                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground/40 mt-2">Initialize your first gathering to start tracking</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`
        flex items-center gap-2 px-3 md:px-5 py-2 md:py-2.5 rounded-lg md:rounded-xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all shrink-0
        ${active ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-muted-foreground hover:bg-white hover:text-foreground hover:shadow-sm'}
      `}
    >
      {icon}
      <span className={active ? 'block' : 'hidden md:block'}>{label}</span>
    </button>
  );
}

function BuildingCard({ id, name, description, members, head, index, setSelectedSubDeptId, setActiveTab }: { id: number, name: string, description: string, members: any[], head: any, index: number, setSelectedSubDeptId: any, setActiveTab: any }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-card border border-border rounded-[2.5rem] overflow-hidden group hover:border-primary transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-primary/5 px-8 py-10"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="w-14 h-14 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-center text-primary">
          <Shield size={28} />
        </div>
        <button className="w-10 h-10 rounded-xl bg-muted/30 flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
          <MoreVertical size={18} />
        </button>
      </div>

      <h4 className="font-black text-lg uppercase tracking-tight mb-1 group-hover:text-primary transition-colors">{name}</h4>
      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em] mb-8">{description || "Organizational Sub-Unit"}</p>
      
      {/* Leadership Info */}
      <div className="flex items-center gap-3 mb-8 p-3 rounded-2xl bg-muted/20 border border-border/50 transition-all group-hover:bg-primary/5 group-hover:border-primary/20">
        <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center text-xs font-black text-primary">
          {head ? `${head.firstName[0]}${head.lastName[0]}` : "?"}
        </div>
        <div>
          <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground leading-none mb-1">Unit Head</p>
          <p className="text-xs font-bold truncate max-w-[120px]">{head ? `${head.firstName} ${head.lastName}` : "No head assigned"}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-10">
        <div className="flex -space-x-2">
          {members.slice(0, 3).map((m: any, i: number) => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-card bg-muted flex items-center justify-center overflow-hidden">
               <Users size={14} className="text-muted-foreground/50" />
            </div>
          ))}
          {members.length > 3 && (
            <div className="w-8 h-8 rounded-full border-2 border-card bg-primary/10 flex items-center justify-center text-[10px] font-black text-primary">
              +{members.length - 3}
            </div>
          )}
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest leading-none mb-1">Workforce</p>
          <p className="text-sm font-black text-foreground">{members.length} Members</p>
        </div>
      </div>

      <button 
        onClick={() => {
          setSelectedSubDeptId(id);
          setActiveTab('overview');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="w-full h-14 flex items-center justify-center gap-3 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
      >
        <span>Manage Unit</span>
        <ArrowRight size={16} />
      </button>
    </motion.div>
  );
}

function EventCard({ event }: { event: any }) {
  return (
    <motion.div 
      layout
      className="bg-card border border-border rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:shadow-primary/5 group transition-all duration-500 hover:border-primary/50"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="px-4 py-2 bg-primary/5 border border-primary/20 text-primary rounded-xl text-[10px] font-black uppercase tracking-widest">
           {event.eventType}
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock size={14} />
          <span className="text-[10px] font-black uppercase tracking-widest">
            {event.isRecurring ? (
              event.recurrenceType === 'WEEKLY' ? 
                `Every ${(event.recurringDays || []).map((d: string) => d.slice(0,3)).join(', ')}` : 
                `${event.monthlyOccurrence} ${event.monthlyDay} of month`
            ) : event.eventTime || "TBD"}
          </span>
        </div>
      </div>
      
      <h4 className="text-xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">{event.title}</h4>
      <p className="text-sm text-muted-foreground font-medium mb-8 line-clamp-2 leading-relaxed">
        {event.description || "No description provided for this gathering."}
      </p>
      
      <div className="flex items-center justify-between pt-8 border-t border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-muted/40 flex items-center justify-center text-muted-foreground">
            <MapPin size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground leading-none mb-1">Location</p>
            <p className="text-xs font-bold">{event.location || "Main Campus"}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground leading-none mb-1">
            {event.isRecurring ? "Recurrence" : "Date"}
          </p>
          <p className="text-xs font-bold text-primary">
            {event.isRecurring ? (
              <span className="flex items-center gap-1 justify-end">
                <Sparkles size={10} /> 
                {event.recurrenceType === 'WEEKLY' ? 
                  (event.recurringDays?.length === 7 ? 'Daily' : 
                   event.recurringDays?.length === 5 && !event.recurringDays.includes('Saturday') ? 'Weekdays' : 
                   event.recurringDays?.length === 2 && event.recurringDays.includes('Saturday') ? 'Weekends' :
                   (event.recurringDays || []).map((d: string) => d.slice(0,3)).join(', ')) : 
                  `${event.monthlyOccurrence} ${event.monthlyDay}`}
              </span>
            ) : new Date(event.eventDate).toLocaleDateString()}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function QuickStat({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-5">
      <div className="w-14 h-14 rounded-2xl bg-muted/10 flex items-center justify-center text-2xl">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase font-black tracking-[0.2em] text-muted-foreground leading-none mb-2">{label}</p>
        <p className="text-2xl font-black text-foreground">{value}</p>
      </div>
    </div>
  );
}

function ObjectiveItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 group">
      <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0 shadow-[0_0_10px_rgba(37,99,235,0.4)]" />
      <span className="text-sm font-bold text-foreground/80 group-hover:text-foreground transition-colors">{text}</span>
    </li>
  );
}

function ActivityItem({ title, time, description, icon, color }: { title: string, time: string, description: string, icon: React.ReactNode, color: string }) {
  return (
    <div className="flex gap-6 relative">
      <div className="absolute left-[11px] top-[28px] bottom-[-28px] w-px bg-border/50" />
      <div className={`w-6 h-6 rounded-lg ${color} flex items-center justify-center text-white ring-4 ring-background relative z-10 shadow-lg shadow-black/5`}>
        {icon}
      </div>
      <div className="space-y-1 pb-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-foreground">{title}</p>
          <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">{time}</span>
        </div>
        <p className="text-xs font-medium text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
