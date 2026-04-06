"use client";

import React, { useState } from 'react';
import { 
  Users, Crown, ShieldCheck, UserCircle, 
  ChevronRight, ChevronDown, Plus, Edit, 
  Search, ZoomIn, ZoomOut, Maximize2,
  MoreVertical, Mail, Phone, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Types
interface OrganogramNode {
  id: string;
  name: string;
  role: string;
  type: 'ADMIN' | 'DEPT_HEAD' | 'SUB_DEPT_HEAD' | 'WORKER';
  avatar?: string;
  children?: OrganogramNode[];
}

// Mock Hierarchy Data
const HIERARCHY: OrganogramNode = {
  id: '1',
  name: 'Rev. Dr. Sam Adeyemi',
  role: 'General Overseer / Super Admin',
  type: 'ADMIN',
  children: [
    {
      id: '2',
      name: 'Pastor Sarah Smith',
      role: 'Choir & Worship Head',
      type: 'DEPT_HEAD',
      children: [
        {
          id: '3',
          name: 'Minister David King',
          role: 'Sub-Dept Head (Vox)',
          type: 'SUB_DEPT_HEAD',
          children: [
            { id: '4', name: 'James Wilson', role: 'Vocalist', type: 'WORKER' },
            { id: '5', name: 'Mary Johnson', role: 'Vocalist', type: 'WORKER' },
          ]
        },
        {
          id: '6',
          name: 'Minister Grace Lee',
          role: 'Sub-Dept Head (Band)',
          type: 'SUB_DEPT_HEAD',
          children: [
            { id: '7', name: 'Peter Pan', role: 'Drummer', type: 'WORKER' },
          ]
        }
      ]
    },
    {
      id: '8',
      name: 'Pastor John Doe',
      role: 'Media & Tech Head',
      type: 'DEPT_HEAD',
      children: [
        {
          id: '9',
          name: 'Minister Tech Guy',
          role: 'Digital Lead',
          type: 'SUB_DEPT_HEAD',
          children: [
            { id: '10', name: 'Alice Wonder', role: 'Editor', type: 'WORKER' },
          ]
        }
      ]
    }
  ]
};

interface OrganogramClientProps {
  isAdmin?: boolean;
}

export default function OrganogramClient({ isAdmin = false }: OrganogramClientProps) {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['1', '2', '8']));
  const [searchQuery, setSearchQuery] = useState('');

  const toggleNode = (id: string) => {
    const next = new Set(expandedNodes);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedNodes(next);
  };

  const renderNode = (node: OrganogramNode, depth: number = 0) => {
    const isExpanded = expandedNodes.has(node.id);
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div key={node.id} className="relative">
        <div 
          className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 group ${
            node.type === 'ADMIN' ? 'bg-primary/5 border-primary/20 shadow-lg shadow-primary/5' : 
            node.type === 'DEPT_HEAD' ? 'bg-card border-border hover:border-primary/30' :
            node.type === 'SUB_DEPT_HEAD' ? 'bg-card/60 border-border hover:border-primary/20' :
            'bg-card/40 border-border border-dashed'
          }`}
          style={{ marginLeft: `${depth * 2}rem` }}
        >
          {/* Connector Line (Vertical) */}
          {depth > 0 && (
            <div className="absolute -left-4 top-0 bottom-0 w-px bg-border/50">
              <div className="absolute top-1/2 left-0 w-4 h-px bg-border/50" />
            </div>
          )}

          <div className="flex-1 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
              node.type === 'ADMIN' ? 'bg-primary text-white shadow-md' : 'bg-muted text-muted-foreground'
            }`}>
              {node.name.charAt(0)}
            </div>
            
            <div className="overflow-hidden">
              <div className="flex items-center gap-2">
                <p className="font-bold truncate">{node.name}</p>
                {node.type === 'ADMIN' && <Crown size={14} className="text-amber-500 fill-amber-500" />}
                {node.type === 'DEPT_HEAD' && <ShieldCheck size={14} className="text-primary" />}
              </div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest truncate">{node.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground transition-colors">
                  <Edit size={16} />
                </button>
                <button className="p-2 hover:bg-muted rounded-lg text-primary transition-colors">
                  <Plus size={16} />
                </button>
              </div>
            )}
            
            <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground">
              <MoreVertical size={16} />
            </button>

            {hasChildren && (
              <button 
                onClick={() => toggleNode(node.id)}
                className="p-2 bg-muted/50 hover:bg-muted rounded-lg text-muted-foreground transition-colors"
              >
                {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
            )}
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && hasChildren && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2 space-y-2"
            >
              {node.children!.map(child => renderNode(child, depth + 1))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
            <Users className="text-primary h-10 w-10" />
            Organogram
          </h1>
          <p className="text-muted-foreground mt-1 font-medium italic">
            Visualizing the architecture of our service.
          </p>
        </div>

        <div className="flex items-center gap-3">
           <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search structure..."
                className="pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card/60 backdrop-blur-md focus:ring-2 focus:ring-primary/20 outline-none w-64 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
           </div>
           
           <div className="flex bg-muted/30 p-1 rounded-xl border border-border">
              <button className="p-2 hover:bg-card rounded-lg transition-all"><ZoomIn size={18} /></button>
              <button className="p-2 hover:bg-card rounded-lg transition-all"><ZoomOut size={18} /></button>
              <button className="p-2 hover:bg-card rounded-lg transition-all ml-1"><Maximize2 size={18} /></button>
           </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
         <StatsCard label="Admins" value={3} color="border-primary/20" />
         <StatsCard label="Dept Heads" value={12} color="border-primary/20" />
         <StatsCard label="Sub-Heads" value={24} color="border-primary/20" />
         <StatsCard label="Workers" value={142} color="border-primary/10" />
      </div>

      {/* Heirarchy Tree */}
      <div className="bg-muted/10 p-8 rounded-[2rem] border border-border border-dashed relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <Users size={300} />
        </div>
        
        <div className="max-w-4xl mx-auto space-y-4">
          {renderNode(HIERARCHY)}
        </div>
      </div>

      {/* Floating Action Button for Admins */}
      {isAdmin && (
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-8 right-8 h-14 w-14 rounded-full bg-primary text-white shadow-2xl flex items-center justify-center group z-50 hover:bg-primary/90 transition-colors"
        >
          <Plus size={28} />
          <span className="absolute right-full mr-4 px-3 py-1.5 bg-card border border-border rounded-lg text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 whitespace-nowrap shadow-xl transition-opacity">
            Quick Add
          </span>
        </motion.button>
      )}
    </div>
  );
}

function StatsCard({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div className={`bg-card/40 backdrop-blur-md p-4 rounded-3xl border ${color} shadow-sm transition-all hover:scale-[1.02]`}>
       <p className="text-3xl font-black">{value}</p>
       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
    </div>
  );
}
