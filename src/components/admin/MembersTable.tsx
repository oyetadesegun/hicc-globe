"use client";

import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, Download, 
  MoreVertical, Eye, Trash2, 
  UserCheck, ChevronLeft, ChevronRight,
  User, MessageSquare, Plus, CheckCircle,
  Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ComposeMessageModal from './ComposeMessageModal';

interface Member {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  profilePicture: string | null;
  isActive: boolean;
  createdAt: string | Date;
  department?: string;
  smallGroup?: string;
  isHead?: boolean;
}

interface MembersTableProps {
  initialMembers: Member[];
  onPromoteToLeader?: (member: Member) => void;
  onPromoteToAssistantLeader?: (member: Member) => void;
  onDemoteToMember?: (member: Member) => void;
  onRemoveMember?: (member: Member) => void;
  headId?: number;
  assistantHeadId?: number;
}

export default function MembersTable({ 
  initialMembers, 
  onPromoteToLeader, 
  onPromoteToAssistantLeader, 
  onDemoteToMember,
  onRemoveMember,
  headId,
  assistantHeadId
}: MembersTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [groupFilter, setGroupFilter] = useState<string>('ALL');
  
  // Selection State
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  
  const filteredMembers = useMemo(() => {
    return initialMembers.filter(member => {
      const fullName = `${member.firstName} ${member.lastName}`.toLowerCase();
      const matchesSearch = fullName.includes(searchQuery.toLowerCase()) || 
                          member.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = roleFilter === 'ALL' || member.role === roleFilter;
      
      const matchesGroup = groupFilter === 'ALL' || 
                          (groupFilter === 'HEADS' && (member.role.includes('HEAD') || member.isHead)) ||
                          (member.department === groupFilter || member.smallGroup === groupFilter);

      return matchesSearch && matchesRole && matchesGroup;
    });
  }, [initialMembers, searchQuery, roleFilter, groupFilter]);

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredMembers.length && filteredMembers.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredMembers.map(m => m.id)));
    }
  };

  const toggleSelect = (id: number) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const [selectedMembersData, setSelectedMembersData] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchSelectedMembers = async () => {
      if (selectedIds.size === 0) {
        setSelectedMembersData([]);
        return;
      }
      
      try {
        const ids = Array.from(selectedIds).join(',');
        const res = await fetch(`/api/admin/members?ids=${ids}`);
        if (res.ok) {
          const data = await res.json();
          setSelectedMembersData(data.users);
        }
      } catch (err) {
        console.error('Error fetching selected members:', err);
      }
    };
    
    fetchSelectedMembers();
  }, [selectedIds]);

  return (
    <div className="space-y-4">
      {/* Table Header Controls */}
      <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-muted/20">
          <div className="relative w-full lg:w-96">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              type="text"
              placeholder="Search by name, email or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-2xl text-sm focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-inner"
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <select 
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="bg-background border border-border px-4 py-2.5 rounded-xl text-sm font-bold outline-none focus:ring-4 focus:ring-primary/10 transition-all cursor-pointer"
            >
              <option value="ALL">All Member Types</option>
              <option value="ADMIN">Super Admins</option>
              <option value="PASTOR">Pastors</option>
              <option value="MEMBER">General Members</option>
            </select>

            <select 
              value={groupFilter}
              onChange={(e) => setGroupFilter(e.target.value)}
              className="bg-primary/5 border border-primary/20 text-primary px-4 py-2.5 rounded-xl text-sm font-bold outline-none focus:ring-4 focus:ring-primary/10 transition-all cursor-pointer"
            >
              <option value="ALL">All Groups</option>
              <option value="HEADS">Departmental Heads Only</option>
              <option value="Choir">Choir Department</option>
              <option value="Media">Media Department</option>
              <option value="Grace Cell">Grace Small Group</option>
            </select>
            
            <button className="flex items-center gap-2 px-4 py-2.5 bg-background border border-border rounded-xl text-sm font-bold hover:bg-muted transition-all">
              <Download size={16} />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/30 border-b border-border">
                <th className="px-6 py-5 w-12">
                   <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded-lg border-border text-primary focus:ring-primary/20 transition-all cursor-pointer"
                    checked={selectedIds.size === filteredMembers.length && filteredMembers.length > 0}
                    onChange={toggleSelectAll}
                   />
                </th>
                <th className="px-6 py-5 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Member Identity</th>
                <th className="px-6 py-5 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Authority Level</th>
                <th className="px-6 py-5 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Association</th>
                <th className="px-6 py-5 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <AnimatePresence mode="popLayout">
                {filteredMembers.length > 0 ? (
                  filteredMembers.map((member) => (
                    <motion.tr 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={member.id} 
                      className={`hover:bg-primary/5 transition-all group ${selectedIds.has(member.id) ? 'bg-primary/3' : ''}`}
                    >
                      <td className="px-6 py-4">
                         <input 
                          type="checkbox" 
                          className="w-5 h-5 rounded-lg border-border text-primary focus:ring-primary/20 transition-all cursor-pointer"
                          checked={selectedIds.has(member.id)}
                          onChange={() => toggleSelect(member.id)}
                         />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-linear-to-tr from-primary/10 to-indigo-500/10 flex items-center justify-center text-primary font-bold overflow-hidden shrink-0 border border-primary/20 shadow-sm transition-transform group-hover:scale-110 duration-500">
                            {member.profilePicture ? (
                              <img src={member.profilePicture} alt={member.firstName} className="w-full h-full object-cover" />
                            ) : (
                              <span>{member.firstName[0]}{member.lastName[0]}</span>
                            )}
                          </div>
                          <div>
                            <div className="font-bold text-base text-foreground leading-tight flex items-center gap-2">
                              {member.firstName} {member.lastName}
                              {member.id === headId && (
                                <span className="px-1.5 py-0.5 bg-primary text-white text-[8px] font-black uppercase rounded-md shadow-sm">Head</span>
                              )}
                              {member.id === assistantHeadId && (
                                <span className="px-1.5 py-0.5 bg-indigo-500 text-white text-[8px] font-black uppercase rounded-md shadow-sm">Asst. Head</span>
                              )}
                              {member.id !== headId && member.id !== assistantHeadId && (
                                <span className="px-1.5 py-0.5 bg-indigo-500 text-white text-[8px] font-black uppercase rounded-md shadow-sm">Member</span>
                              )}
                            </div>
                            <div className="text-xs text-muted-foreground font-medium mt-0.5">{member.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <RoleBadge role={member.role} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                           <span className="text-sm font-bold text-slate-800">{member.department || 'General'}</span>
                           <span className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{member.smallGroup || 'Not Assigned'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                           {member.isActive ? (
                             <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100 text-[10px] font-black uppercase tracking-widest shadow-sm">
                               <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                               Verified
                             </div>
                           ) : (
                             <button className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-all">
                               Verify
                             </button>
                           )}
                           <div className="relative group/menu">
                             <button className="p-2.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-all">
                                <MoreVertical size={18} />
                             </button>
                             <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border shadow-2xl rounded-2xl py-2 invisible group-hover/menu:visible opacity-0 group-hover/menu:opacity-100 transition-all z-50">
                                {onPromoteToLeader && member.id !== headId && (
                                  <button 
                                    onClick={() => onPromoteToLeader(member)}
                                    className="w-full px-4 py-2 text-left text-xs font-bold hover:bg-primary/5 hover:text-primary transition-all flex items-center gap-2"
                                  >
                                    <Shield size={14} /> Promote to Leader
                                  </button>
                                )}
                                {onPromoteToAssistantLeader && member.id !== assistantHeadId && (
                                  <button 
                                    onClick={() => onPromoteToAssistantLeader(member)}
                                    className="w-full px-4 py-2 text-left text-xs font-bold hover:bg-primary/5 hover:text-primary transition-all flex items-center gap-2"
                                  >
                                    <UserCheck size={14} /> Make Asst. Leader
                                  </button>
                                )}
                                {onDemoteToMember && (member.id === headId || member.id === assistantHeadId) && (
                                  <button 
                                    onClick={() => onDemoteToMember(member)}
                                    className="w-full px-4 py-2 text-left text-xs font-bold hover:bg-primary/5 hover:text-primary transition-all flex items-center gap-2"
                                  >
                                    <User size={14} /> Demote to Member
                                  </button>
                                )}
                                {onRemoveMember && (
                                  <button 
                                    onClick={() => onRemoveMember(member)}
                                    className="w-full px-4 py-2 text-left text-xs font-bold hover:bg-red-50 text-red-500 transition-all flex items-center gap-2"
                                  >
                                    <Trash2 size={14} /> Remove Member
                                  </button>
                                )}
                             </div>
                           </div>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr key="none">
                     <td colSpan={5} className="px-6 py-32 text-center">
                        <div className="flex flex-col items-center gap-4 text-muted-foreground">
                           <Search size={40} className="opacity-20 translate-y-2" />
                           <p className="italic font-medium">No members found matching your current filters.</p>
                        </div>
                     </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Table Pagination Placeholder */}
        <div className="px-10 py-6 border-t border-border flex items-center justify-between bg-muted/5">
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
            Total results: {filteredMembers.length} records found
          </p>
          <div className="flex items-center gap-3">
            <button className="p-2.5 rounded-xl border border-border bg-background hover:bg-muted disabled:opacity-30 transition-all" disabled>
              <ChevronLeft size={18} />
            </button>
            <button className="p-2.5 rounded-xl border border-border bg-background hover:bg-muted disabled:opacity-30 transition-all" disabled>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <AnimatePresence>
        {selectedIds.size > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 px-8 py-5 bg-slate-900 text-white rounded-[2rem] shadow-2xl border border-white/10 backdrop-blur-2xl"
          >
            <div className="flex items-center gap-4 border-r border-white/10 pr-6 mr-2">
               <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center font-black text-sm shadow-lg shadow-primary/20">
                  {selectedIds.size}
               </div>
               <div className="text-left">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/80">Members Selected</p>
                  <p className="text-xs font-bold text-white/90">Bulk actions ready</p>
               </div>
            </div>

            <div className="flex items-center gap-3">
               <button 
                onClick={() => setIsMessageModalOpen(true)}
                className="flex items-center gap-2.5 px-6 py-3 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/30"
               >
                 <MessageSquare size={18} />
                 <span>Send Broadcast</span>
               </button>
               
               <button className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-white/60 hover:text-white" title="Export Selected">
                 <Download size={20} />
               </button>
               
               <button 
                onClick={() => setSelectedIds(new Set())}
                className="p-3 bg-white/5 hover:bg-red-500/20 rounded-2xl transition-all text-white/60 hover:text-red-400" 
                title="Clear Selection"
                >
                 <Trash2 size={20} />
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ComposeMessageModal 
        isOpen={isMessageModalOpen}
        onClose={() => setIsMessageModalOpen(false)}
        selectedMembers={selectedMembersData}
      />
    </div>
  );
}

function RoleBadge({ role }: { role: string }) {
  const styles: Record<string, string> = {
    ADMIN: "bg-red-100 text-red-700 border-red-200",
    PASTOR: "bg-purple-100 text-purple-700 border-purple-200",
    DEPT_HEAD: "bg-primary/10 text-primary border-primary/20",
    ASSISTANT_DEPT_HEAD: "bg-indigo-100 text-indigo-700 border-indigo-200",
    SUB_DEPT_HEAD: "bg-blue-100 text-blue-700 border-blue-200",
    ASSISTANT_SUB_DEPT_HEAD: "bg-cyan-100 text-cyan-700 border-cyan-200",
    MEMBER: "bg-slate-100 text-slate-700 border-slate-200",
    VISITOR: "bg-emerald-100 text-emerald-700 border-emerald-200",
    DEFAULT: "bg-slate-100 text-slate-700 border-slate-200",
  };

  const currentStyle = styles[role] || styles.DEFAULT;
  const labels: Record<string, string> = {
    ADMIN: 'Super Admin',
    DEPT_HEAD: 'Dept. Head',
    ASSISTANT_DEPT_HEAD: 'Asst. Dept. Head',
    SUB_DEPT_HEAD: 'Sub-Dept. Head',
    ASSISTANT_SUB_DEPT_HEAD: 'Asst. Sub-Dept. Head',
    MEMBER: 'Member',
  };

  const label = labels[role] || role;

  return (
    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] border ${currentStyle}`}>
      {label}
    </span>
  );
}
