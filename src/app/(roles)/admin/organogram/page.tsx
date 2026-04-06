"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Users, Shield, 
  ChevronDown, ChevronRight, 
  MoreVertical, Search,
  Edit2, Trash2, UserPlus,
  Share2, Save
} from 'lucide-react';

interface OrgNode {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar?: string;
  type: 'LEADER' | 'DEPARTMENT' | 'CELL';
  children?: OrgNode[];
}

const initialData: OrgNode = {
  id: '1',
  name: 'Rev. Sam Adeyemi',
  role: 'Senior Pastor / President',
  email: 'sam@harvesters.com',
  type: 'LEADER',
  children: [
    {
      id: '2',
      name: 'Operations & Admin',
      role: 'Directorate',
      email: 'ops@harvesters.com',
      type: 'DEPARTMENT',
      children: [
        {
          id: '5',
          name: 'Media & Tech',
          role: 'Department',
          email: 'media@harvesters.com',
          type: 'DEPARTMENT',
          children: [
             { id: '10', name: 'Video Production', role: 'Sub-Dept', email: 'video@harvesters.com', type: 'DEPARTMENT' },
             { id: '11', name: 'Software Dev', role: 'Sub-Dept', email: 'tech@harvesters.com', type: 'DEPARTMENT' }
          ]
        },
        {
          id: '6',
          name: 'Human Resources',
          role: 'Department',
          email: 'hr@harvesters.com',
          type: 'DEPARTMENT'
        }
      ]
    },
    {
      id: '3',
      name: 'Spiritual Growth',
      role: 'Directorate',
      email: 'spiritual@harvesters.com',
      type: 'DEPARTMENT',
      children: [
        {
          id: '7',
          name: 'Gbagada Campus',
          role: 'Community',
          email: 'gbagada@harvesters.com',
          type: 'DEPARTMENT',
          children: [
            { id: '12', name: 'Grace Small Group', role: 'Small Group', email: 'grace@harvesters.com', type: 'CELL' },
            { id: '13', name: 'Faith Small Group', role: 'Small Group', email: 'faith@harvesters.com', type: 'CELL' }
          ]
        },
        {
          id: '8',
          name: 'Lekki Campus',
          role: 'Community',
          email: 'lekki@harvesters.com',
          type: 'DEPARTMENT'
        }
      ]
    }
  ]
};

export default function OrganogramPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 uppercase">Organogram</h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Manage and visualize the Harvesters structural hierarchy.</p>
        </div>

        <div className="flex items-center gap-3">
           <button 
             onClick={() => setIsEditing(!isEditing)}
             className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
               isEditing 
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' 
                : 'bg-white border border-border text-slate-700 hover:bg-muted'
             }`}
           >
             {isEditing ? <Save size={18} /> : <Edit2 size={18} />}
             <span>{isEditing ? 'Save Structure' : 'Modify Structure'}</span>
           </button>
           
           <button className="p-3.5 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all">
             <Share2 size={20} />
           </button>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-card border border-border p-4 rounded-3xl flex flex-col md:flex-row items-center gap-4 shadow-sm">
         <div className="relative flex-1 w-full">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              role="searchbox"
              type="text" 
              placeholder="Sarch nodes (departments, leaders, groups)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-muted/30 border border-transparent rounded-2xl text-sm focus:bg-background focus:border-primary/20 outline-none transition-all"
            />
         </div>
         <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase border border-blue-100">
               <Shield size={12} /> Admin Mode
            </div>
            <div className="w-px h-6 bg-border mx-2" />
            <div className="flex -space-x-2">
               {[1,2,3].map(i => (
                 <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
               ))}
            </div>
            <span className="text-[10px] font-bold text-muted-foreground ml-2">42 Total Nodes</span>
         </div>
      </div>

      {/* Org Tree Visualization */}
      <div className="bg-slate-50 border border-slate-200 rounded-[3rem] p-8 md:p-12 min-h-[600px] overflow-x-auto custom-scrollbar relative">
         <div className="hidden md:flex absolute top-8 right-12 items-center gap-8 z-10">
            <LegendItem label="Leadership" color="bg-primary" />
            <LegendItem label="Department" color="bg-indigo-500" />
            <LegendItem label="Small Group" color="bg-emerald-500" />
         </div>
         
         <div className="mt-8 max-w-4xl mx-auto">
            <TreeNode node={initialData} isEditing={isEditing} />
         </div>
      </div>
    </div>
  );
}

function TreeNode({ node, isEditing, depth = 0 }: { node: OrgNode, isEditing: boolean, depth?: number }) {
  const [isExpanded, setIsExpanded] = useState(true);
  
  const colors = {
    LEADER: 'border-primary bg-primary/5 text-primary',
    DEPARTMENT: 'border-indigo-500 bg-indigo-50 text-indigo-600',
    CELL: 'border-emerald-500 bg-emerald-50 text-emerald-600'
  };

  return (
    <div className="w-full">
      <div 
        className="relative group flex items-start"
        style={{ marginLeft: `${depth * 2.5}rem` }}
      >
        {/* Connector Line (Vertical) */}
        {depth > 0 && (
          <div className="absolute -left-5 top-0 bottom-0 w-px bg-slate-300/50">
            <div className="absolute top-1/2 left-0 w-5 h-px bg-slate-300/50" />
          </div>
        )}

        <div className={`
          flex-1 p-5 rounded-3xl border-2 shadow-sm transition-all duration-300
          ${colors[node.type]} 
          ${isEditing ? 'hover:shadow-xl hover:scale-[1.01] cursor-grab active:cursor-grabbing' : ''}
          bg-white mb-4
        `}>
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black ${node.type === 'LEADER' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}`}>
                {node.name[0]}
              </div>
              <div className="space-y-0.5">
                <h4 className="font-black text-sm text-slate-900 leading-tight truncate">{node.name}</h4>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">{node.role}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              {isEditing && (
                <button title="Add Member" className="p-2 hover:bg-slate-100 rounded-xl transition-all text-slate-400 hover:text-slate-900">
                  <Plus size={16} />
                </button>
              )}
              {node.children && node.children.length > 0 && (
                <button 
                  onClick={() => setIsExpanded(!isExpanded)}
                  title={isExpanded ? "Collapse" : "Expand"}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-all text-slate-400 hover:text-primary"
                >
                  {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </button>
              )}
              <button className="p-2 hover:bg-slate-100 rounded-xl transition-all text-slate-400 hover:text-slate-900">
                <MoreVertical size={16} />
              </button>
            </div>
          </div>
          
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[9px] font-medium opacity-50 truncate max-w-[120px]">{node.email}</span>
            <div className="flex items-center gap-1.5">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
               <span className="text-[8px] font-black uppercase tracking-tighter opacity-70">Active</span>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && node.children && node.children.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            {node.children.map((child) => (
              <TreeNode key={child.id} node={child} isEditing={isEditing} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LegendItem({ label, color }: { label: string, color: string }) {
  return (
    <div className="flex items-center gap-2 bg-white/50 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-200">
       <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
       <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{label}</span>
    </div>
  );
}
