"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Plus, Users, ChevronRight, MoreVertical, 
  Shield, Edit2, UserPlus, Trash2, 
  Search, Filter, LayoutGrid, List as ListIcon,
  ChevronDown, Briefcase,
  X, Loader2, CheckCircle2, AlertCircle, ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import CreateDepartment from '@/src/components/admin/CreateDepartment';
import MemberSearch from '@/src/components/admin/MemberSearch';
import ActionMenu, { ActionMenuItem } from '@/src/components/admin/ActionMenu';

export default function DepartmentManagementClient() {
  const router = useRouter();
  const [departments, setDepartments] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Hierarchical creation state
  const [parentDept, setParentDept] = useState<{ id: number; name: string } | null>(null);

  // Global Leadership Search State
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchTarget, setSearchTarget] = useState<{ type: 'dept' | 'sub', id: number, name: string } | null>(null);
  const [isUpdatingLeadership, setIsUpdatingLeadership] = useState(false);

  const fetchDepartments = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/departments');
      const data = await res.json();
      if (res.ok) {
        setDepartments(data.departments || []);
      } else {
        setDepartments([]);
      }
    } catch (err) {
      console.error("Failed to fetch departments:", err);
      setDepartments([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  const handleCreateRoot = () => {
    setParentDept(null);
    setIsCreateModalOpen(true);
  };

  const handleCreateSub = (id: number, name: string) => {
    setParentDept({ id, name });
    setIsCreateModalOpen(true);
  };

  const handleUpdateLeadership = async (type: 'dept' | 'sub', id: number, headId: number | null) => {
    setIsUpdatingLeadership(true);
    try {
      const endpoint = type === 'dept' ? `/api/departments/${id}` : `/api/sub-departments/${id}`;
      const res = await fetch(endpoint, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ headId }),
      });
      
      if (res.ok) {
        await fetchDepartments();
        return true;
      }
      return false;
    } catch (err) {
      console.error(`Failed to update ${type} leadership:`, err);
      return false;
    } finally {
      setIsUpdatingLeadership(false);
    }
  };

  const handleOpenSearch = (type: 'dept' | 'sub', id: number, name: string) => {
    setSearchTarget({ type, id, name });
    setIsSearchModalOpen(true);
  };

  const handleSelectMember = async (user: any) => {
    if (!searchTarget) return;
    const success = await handleUpdateLeadership(searchTarget.type, searchTarget.id, user.id);
    if (success) {
      setIsSearchModalOpen(false);
      setSearchTarget(null);
    }
  };

  const handleDeleteDepartment = async (id: number) => {
    if (!confirm("Are you sure you want to delete this department? All sub-departments will be affected.")) return;
    
    setIsLoading(true);
    try {
      const res = await fetch(`/api/departments/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchDepartments();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to delete department");
      }
    } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredDepartments = departments.filter(dept => 
    dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (dept.head && `${dept.head.firstName} ${dept.head.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8 pb-12">
      <CreateDepartment 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={fetchDepartments}
        parentDeptId={parentDept?.id}
        parentDeptName={parentDept?.name}
      />

      {/* Global Member Search Modal */}
      <AnimatePresence>
        {isSearchModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/40 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-card border border-border shadow-2xl rounded-[2.5rem] w-full max-w-lg overflow-hidden relative"
            >
              <div className="p-8">
                 <MemberSearch 
                    onSelect={handleSelectMember} 
                    onClose={() => {
                      setIsSearchModalOpen(false);
                      setSearchTarget(null);
                    }}
                    title={searchTarget?.type === 'dept' ? `Change Head: ${searchTarget.name}` : `Assign Head: ${searchTarget?.name}`}
                 />
              </div>
              
              {isUpdatingLeadership && (
                <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex flex-col items-center justify-center z-50">
                  <Loader2 className="w-10 h-10 text-primary animate-spin mb-2" />
                  <p className="text-sm font-bold tracking-widest uppercase opacity-70">Updating Leadership...</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Church Structure
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage departments, sub-departments, and workforce leadership.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleCreateRoot}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all active:scale-[0.98]"
          >
            <Plus size={20} />
            <span>Create Department</span>
          </button>
        </div>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard label="Total Depts" value={departments.length.toString()} icon={<Briefcase className="text-primary" size={20} />} />
        <StatsCard label="Sub-Depts" value={departments.reduce((acc, d) => acc + (d.subDepartments?.length || 0), 0).toString()} icon={<LayoutGrid className="text-indigo-500" size={20} />} />
        <StatsCard label="Active Heads" value={departments.filter(d => d.headId).length.toString()} icon={<Shield className="text-emerald-500" size={20} />} />
        <StatsCard label="Total Workforce" value="156" icon={<Users className="text-indigo-500" size={20} />} />
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card/30 backdrop-blur-md border border-border/50 p-3 rounded-2xl">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input 
            type="text" 
            placeholder="Search departments or heads..." 
            className="w-full bg-background/50 border-none focus:ring-2 focus:ring-primary/20 rounded-xl pl-10 py-2 text-sm text-foreground"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-background/50 rounded-xl text-sm font-medium border border-border/50 hover:bg-background transition-colors text-foreground">
            <Filter size={16} />
            <span>Filter</span>
          </button>
          <div className="h-6 w-px bg-border/50 mx-2 hidden md:block" />
          <button className="p-2 bg-primary/10 text-primary rounded-lg">
            <LayoutGrid size={20} />
          </button>
          <button className="p-2 text-muted-foreground hover:bg-muted transition-colors rounded-lg">
            <ListIcon size={20} />
          </button>
        </div>
      </div>

      {/* Department Grid */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4 text-foreground">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
          <p className="text-sm font-medium text-muted-foreground animate-pulse">Syncing church structures...</p>
        </div>
      ) : filteredDepartments.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredDepartments.map((dept, index) => (
            <DepartmentCard 
              key={dept.id} 
              department={dept} 
              index={index} 
              onAddSub={() => handleCreateSub(dept.id, dept.name)}
              onOpenSearch={handleOpenSearch}
              onManage={(id) => router.push(`/admin/departments/${id}`)}
              onDelete={handleDeleteDepartment}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-card/10 rounded-3xl border border-dashed border-border/50 text-foreground">
          <Briefcase className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-lg font-bold">No departments found</h3>
          <p className="text-sm text-muted-foreground max-w-xs mx-auto">Try adjusting your search or create a new department structure.</p>
        </div>
      )}
    </div>
  );
}

function StatsCard({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="bg-card/40 backdrop-blur-sm border border-border/50 p-4 rounded-2xl flex items-center gap-4 group hover:border-primary/30 transition-all duration-500">
      <div className="w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <div className="text-foreground">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
}

function DepartmentCard({ 
  department, 
  index, 
  onAddSub, 
  onOpenSearch,
  onManage,
  onDelete
}: { 
  department: any, 
  index: number, 
  onAddSub: () => void,
  onOpenSearch: (type: 'dept' | 'sub', id: number, name: string) => void,
  onManage: (id: number) => void,
  onDelete: (id: number) => void
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const headName = department.head 
    ? `${department.head.firstName} ${department.head.lastName}`
    : 'No Head Assigned';
  
  const headInitials = department.head
    ? `${department.head.firstName[0]}${department.head.lastName[0]}`
    : '??';

  const menuItems: ActionMenuItem[] = [
    { 
      icon: <Edit2 size={16} />, 
      label: 'Edit Details', 
      onClick: () => alert('Edit feature coming soon!') 
    },
    { 
      icon: <UserPlus size={16} />, 
      label: 'Assign Leadership', 
      onClick: () => onOpenSearch('dept', department.id, department.name)
    },
    { 
      icon: <Trash2 size={16} />, 
      label: 'Delete Department', 
      variant: 'danger',
      onClick: () => onDelete(department.id)
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-card/40 backdrop-blur-md border border-border shadow-sm rounded-3xl overflow-hidden group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 hover:border-primary/20 text-foreground"
    >
      <div className="p-6 space-y-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-linear-to-tr from-primary/20 to-indigo-500/20 flex items-center justify-center text-primary font-bold text-xl">
              {department.name.substring(0, 1)}
            </div>
            <div>
              <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{department.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-1">{department.description}</p>
            </div>
          </div>
          
          <div className="relative">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsMenuOpen(!isMenuOpen);
              }}
              className="p-2 text-muted-foreground hover:bg-muted rounded-xl transition-colors"
            >
              <MoreVertical size={20} />
            </button>
            <ActionMenu 
              isOpen={isMenuOpen}
              onClose={() => setIsMenuOpen(false)}
              items={menuItems}
              className="top-full right-0 mt-2 shadow-xl border-border/50"
            />
          </div>
        </div>

        {/* Head Info */}
        <div className="bg-background/40 rounded-2xl p-4 border border-border/50 flex items-center justify-between group/head relative">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold ring-2 ring-background ring-offset-2 ${department.head ? 'bg-linear-to-tr from-primary to-indigo-600' : 'bg-muted'}`}>
              {headInitials}
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground">Department Head</p>
              <p className="text-sm font-bold">{headName}</p>
            </div>
          </div>
          <button 
            onClick={() => onOpenSearch('dept', department.id, department.name)}
            className="text-[10px] uppercase font-black tracking-tighter text-primary hover:underline hover:scale-105 transition-all"
          >
            Change
          </button>
        </div>

        {/* Sub-Departments List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Sub-Departments ({department.subDepartments?.length || 0})</p>
            <button 
              onClick={onAddSub}
              className="text-xs font-medium flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
            >
              <Plus size={14} />
              Add New
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 relative">
            {(department.subDepartments || []).map((sub: any) => (
              <div key={sub.id} className="relative group/sub">
                <div className="flex items-center justify-between p-3 bg-muted/20 border border-border/40 rounded-xl hover:bg-muted/40 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary/40 group-hover/sub:bg-primary transition-colors" />
                    <div className="flex flex-col">
                      <p className="text-xs font-bold">{sub.name}</p>
                      {sub.head ? (
                        <p className="text-[10px] text-muted-foreground">Head: {sub.head.firstName} {sub.head.lastName}</p>
                      ) : (
                        <p className="text-[10px] text-muted-foreground italic">No head assigned</p>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenSearch('sub', sub.id, sub.name);
                    }}
                    className="p-1.5 hover:bg-primary/10 rounded-lg text-primary opacity-0 group-hover/sub:opacity-100 transition-all"
                  >
                    <UserPlus size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 py-4 bg-muted/20 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Users size={14} />
          <span>{department.memberCount || 0} Workforce Members</span>
        </div>
        <button 
          onClick={() => onManage(department.id)}
          className="text-xs font-bold flex items-center gap-1 hover:text-primary transition-colors text-foreground"
        >
          Manage Group
          <ChevronRight size={14} />
        </button>
      </div>
    </motion.div>
  );
}
