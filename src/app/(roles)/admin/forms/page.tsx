"use client";

import React, { useState } from 'react';
import { 
  FileText, Plus, Search, ChevronRight, 
  Clock, CheckCircle2, MoreVertical,
  Filter, Download, Eye, Edit,
  Layers, Users, BookOpen, BarChart3,
  Calendar, MousePointer2, Share2, Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface FormStats {
  totalForms: number;
  totalSubmissions: number;
  completionRate: string;
  activeParticipants: number;
}

const MOCK_STATS: FormStats = {
  totalForms: 12,
  totalSubmissions: 1450,
  completionRate: '88%',
  activeParticipants: 842
};

const MOCK_FORMS = [
  { 
    id: '1', 
    title: 'Workers Application 2024', 
    description: 'Core application for members joining any church department or workforce unit.',
    status: 'PUBLISHED',
    createdAt: '2024-03-20',
    responses: 450,
    submissions: 512,
    category: 'Workforce',
    shareUrl: 'harvesters.com/f/workers-2024'
  },
  { 
    id: '2', 
    title: 'Discovery Stage 1 Registration', 
    description: 'Foundation school registration for new members and converts.',
    status: 'DRAFT',
    createdAt: '2024-03-22',
    responses: 0,
    submissions: 0,
    category: 'Education'
  },
  { 
    id: '3', 
    title: 'Global Workers Conference RSVP', 
    description: 'Attendance tracking and breakout session selection for the upcoming conference.',
    status: 'PUBLISHED',
    createdAt: '2024-03-28',
    responses: 890,
    submissions: 940,
    category: 'Events',
    shareUrl: 'harvesters.com/f/gwc-2024'
  },
];

export default function AdminFormsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-border">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 uppercase">Forms & Surveys</h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Design, publish, and analyze church-wide data collection forms.</p>
        </div>
        
        <button className="group flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all">
          <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
          <span>Create New Form</span>
        </button>
      </div>

      {/* Stats Cards - Inspired by reference project */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Forms" 
          value={MOCK_STATS.totalForms.toString()} 
          icon={<FileText size={20} />} 
          trend="+2 this month"
          color="blue"
        />
        <StatsCard 
          title="Total Submissions" 
          value={MOCK_STATS.totalSubmissions.toLocaleString()} 
          icon={<MousePointer2 size={20} />} 
          trend="15% increase"
          color="purple"
        />
        <StatsCard 
          title="Completion Rate" 
          value={MOCK_STATS.completionRate} 
          icon={<CheckCircle2 size={20} />} 
          trend="Highly Engaged"
          color="emerald"
        />
        <StatsCard 
          title="Active Participants" 
          value={MOCK_STATS.activeParticipants.toLocaleString()} 
          icon={<Users size={20} />} 
          trend="Unique members"
          color="indigo"
        />
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row items-center gap-4 bg-card border border-border p-3 rounded-3xl shadow-sm">
        <div className="relative flex-1 w-full">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search forms by title, category or status..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-muted/30 border border-transparent rounded-2xl text-sm focus:bg-background focus:border-primary/20 outline-none transition-all font-medium"
          />
        </div>
        <div className="flex items-center gap-2 pr-2">
           <FilterDropdown label="All Categories" />
           <FilterDropdown label="Status" />
           <div className="w-px h-8 bg-border mx-2" />
           <button className="p-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all shadow-lg active:scale-95">
             <Download size={18} />
           </button>
        </div>
      </div>

      {/* Forms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {MOCK_FORMS
            .filter(f => f.title.toLowerCase().includes(searchQuery.toLowerCase()))
            .map((form) => (
              <FormCard key={form.id} form={form} />
            ))}
        </AnimatePresence>
        
        {/* Placeholder for "Add" feel */}
        <button className="border-2 border-dashed border-border rounded-[2.5rem] p-8 flex flex-col items-center justify-center gap-4 text-muted-foreground hover:border-primary/50 hover:bg-primary/5 transition-all min-h-[300px] group">
           <div className="w-16 h-16 rounded-3xl bg-muted flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
             <Plus size={32} />
           </div>
           <div className="text-center">
             <p className="font-black uppercase tracking-widest text-xs mb-1">Create New</p>
             <p className="text-xs opacity-60">Design a custom data collection flow</p>
           </div>
        </button>
      </div>
    </div>
  );
}

function StatsCard({ title, value, icon, trend, color }: { title: string, value: string, icon: React.ReactNode, trend: string, color: 'blue' | 'purple' | 'emerald' | 'indigo' }) {
  const colors = {
    blue: 'text-blue-600 bg-blue-50 border-blue-100 shadow-blue-200/50',
    purple: 'text-purple-600 bg-purple-50 border-purple-100 shadow-purple-200/50',
    emerald: 'text-emerald-600 bg-emerald-50 border-emerald-100 shadow-emerald-200/50',
    indigo: 'text-indigo-600 bg-indigo-50 border-indigo-100 shadow-indigo-200/50',
  };

  return (
    <div className={`p-6 rounded-[2rem] border bg-white shadow-xl flex flex-col gap-4 transform hover:-translate-y-1 transition-all duration-300 group`}>
      <div className="flex items-center justify-between">
        <div className={`p-3.5 rounded-2xl ${colors[color]} border shadow-lg group-hover:scale-110 transition-transform duration-500`}>
          {icon}
        </div>
        <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">{title}</div>
      </div>
      <div className="space-y-1">
        <h3 className="text-3xl font-black tracking-tighter text-slate-900">{value}</h3>
        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">{trend}</p>
      </div>
    </div>
  );
}

function FormCard({ form }: { form: any }) {
  const isPublished = form.status === 'PUBLISHED';

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white border border-border rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 flex flex-col group"
    >
      {/* Visual Header */}
      <div className="h-24 bg-linear-to-br from-slate-50 to-slate-100 border-b border-border p-6 flex justify-between items-start">
         <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
           isPublished 
            ? 'bg-emerald-500 text-white border-emerald-400' 
            : 'bg-amber-100 text-amber-600 border-amber-200'
         }`}>
           {form.status}
         </div>
         <button className="p-2 bg-white rounded-xl shadow-sm text-muted-foreground hover:text-slate-900 transition-colors">
            <MoreVertical size={18} />
         </button>
      </div>

      <div className="p-8 flex-1 flex flex-col space-y-6">
        <div className="space-y-2">
          <h3 className="text-xl font-black tracking-tight text-slate-900 group-hover:text-primary transition-colors leading-tight">{form.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 font-medium leading-relaxed">{form.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 pb-6 pt-2">
           <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/50">Submissions</span>
              <div className="flex items-center gap-2">
                 <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full" 
                      style={{ width: form.submissions > 0 ? `${(form.responses / form.submissions) * 100}%` : '0%' }} 
                    />
                 </div>
                 <span className="text-xs font-black">{form.responses}</span>
              </div>
           </div>
           <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/50">Category</span>
              <p className="text-xs font-bold text-slate-700">{form.category}</p>
           </div>
        </div>

        <div className="pt-6 border-t border-slate-100 mt-auto flex items-center justify-between gap-3">
           {isPublished ? (
             <Link 
               href={`/admin/forms/${form.id}`}
               className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-2xl text-xs font-black uppercase tracking-widest transition-all"
             >
               <Eye size={16} />
               <span>Analytics</span>
             </Link>
           ) : (
             <Link 
               href={`/admin/builder/${form.id}`}
               className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all"
             >
               <Edit size={16} />
               <span>Build Form</span>
             </Link>
           )}
           <button className="p-3.5 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-2xl transition-all">
             <Share2 size={18} />
           </button>
        </div>
      </div>
    </motion.div>
  );
}

function FilterDropdown({ label }: { label: string }) {
  return (
    <button className="flex items-center gap-2 px-4 py-2 bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground rounded-2xl text-xs font-black uppercase tracking-widest border border-transparent hover:border-border transition-all">
       <span>{label}</span>
       <ChevronRight size={14} className="rotate-90" />
    </button>
  );
}
