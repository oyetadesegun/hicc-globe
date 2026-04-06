"use client";

import React, { useState } from 'react';
import { 
  Plus, Users, ChevronRight, MoreVertical, 
  Shield, Edit2, UserPlus, Trash2, 
  Search, Filter, LayoutGrid, List as ListIcon,
  ChevronDown, MapPin, Clock, Calendar as CalendarIcon,
  Users2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock data for Fellowship structure
const INITIAL_COMMUNITIES = [
  {
    id: 'comm-1',
    name: 'Lekki Community',
    description: 'Serving the island and surrounding areas.',
    head: { name: 'Pastor Tony Elumelu', email: 'tony.e@harvesters.com', avatar: 'TE' },
    smallGroups: [
      { id: 'sg-1', name: 'Lekki Phase 1 A', head: 'John Okafor', assistant: 'Blessing Udoh', location: 'Lekki Phase 1', day: 'Wednesdays', time: '6:30 PM' },
      { id: 'sg-2', name: 'Victoria Island Fellowship', head: 'Chidi Oke', assistant: 'Sarah Abiola', location: 'Oniru', day: 'Tuesdays', time: '7:00 PM' }
    ],
    groupCount: 12
  },
  {
    id: 'comm-2',
    name: 'Ikeja Community',
    description: 'Mainland central fellowship hub.',
    head: { name: 'Pastor Segun Arinze', email: 'segun.a@harvesters.com', avatar: 'SA' },
    smallGroups: [
      { id: 'sg-3', name: 'Maryland Professionals', head: 'Rita Dominic', assistant: 'Genevieve Nnaji', location: 'Maryland', day: 'Thursdays', time: '6:00 PM' },
      { id: 'sg-4', name: 'Gbagada Family West', head: 'Ramsey Noah', assistant: 'Omotola J.', location: 'Gbagada Phase 2', day: 'Wednesdays', time: '6:45 PM' }
    ],
    groupCount: 8
  }
];

export default function SmallGroupManagementClient() {
  const [communities, setCommunities] = useState(INITIAL_COMMUNITIES);
  const [isAddingCommunity, setIsAddingCommunity] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Fellowship Network
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage Communities and nested Small Groups hierarchy.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsAddingCommunity(true)}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all active:scale-[0.98]"
          >
            <Plus size={20} />
            <span>New Community</span>
          </button>
        </div>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard label="Communities" value={communities.length.toString()} icon={<Users2 className="text-primary" size={20} />} />
        <StatsCard label="Small Groups" value="24" icon={<LayoutGrid className="text-indigo-500" size={20} />} />
        <StatsCard label="Leadership" value="72" icon={<Shield className="text-emerald-500" size={20} />} />
        <StatsCard label="Member Reach" value="482" icon={<Users className="text-orange-500" size={20} />} />
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card/30 backdrop-blur-md border border-border/50 p-3 rounded-2xl">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input 
            type="text" 
            placeholder="Search communities, groups or leaders..." 
            className="w-full bg-background/50 border-none focus:ring-2 focus:ring-primary/20 rounded-xl pl-10 py-2 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-background/50 rounded-xl text-sm font-medium border border-border/50 hover:bg-background transition-colors">
            <Filter size={16} />
            <span>Fellowship Type</span>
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

      {/* Community Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {communities.map((comm, index) => (
          <CommunityCard key={comm.id} community={comm} index={index} />
        ))}
      </div>

      {/* Creation Modal Placeholder */}
      <AnimatePresence>
        {isAddingCommunity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg bg-card border border-border shadow-2xl rounded-3xl overflow-hidden"
            >
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h3 className="text-xl font-bold">Create New Community</h3>
                <button onClick={() => setIsAddingCommunity(false)} className="text-muted-foreground hover:text-foreground italic text-sm">Close</button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium px-1">Community Name</label>
                  <input type="text" placeholder="e.g. Surulere Fellowship Community" className="w-full bg-muted/30 border-border/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-hidden transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium px-1">Geographic Area</label>
                  <input type="text" placeholder="e.g. Lagos Mainland" className="w-full bg-muted/30 border-border/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 outline-hidden transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium px-1 flex items-center justify-between">
                    <span>Community Head (Pastor)</span>
                    <span className="text-[10px] text-primary uppercase font-bold tracking-tighter cursor-pointer hover:underline">Pick Leader</span>
                  </label>
                  <div className="w-full bg-muted/30 border border-border/50 rounded-xl px-4 py-3 text-muted-foreground flex items-center justify-between italic text-sm">
                    Select a pastor or leader...
                    <UserPlus size={18} />
                  </div>
                </div>
              </div>
              <div className="p-6 bg-muted/20 border-t border-border flex items-center justify-end gap-3">
                <button onClick={() => setIsAddingCommunity(false)} className="px-5 py-2.5 rounded-xl hover:bg-muted transition-colors text-sm font-medium">Cancel</button>
                <button className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 transition-all active:scale-95">
                  Confirm Community
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatsCard({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="bg-card/40 backdrop-blur-sm border border-border/50 p-4 rounded-2xl flex items-center gap-4 group hover:border-primary/30 transition-all duration-500">
      <div className="w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
}

function CommunityCard({ community, index }: { community: any, index: number }) {
  const [isExpanded, setIsExpanded] = useState(index === 0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-card/40 backdrop-blur-md border border-border shadow-sm rounded-3xl overflow-hidden group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 hover:border-primary/20"
    >
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-linear-to-tr from-emerald-500/20 to-teal-500/20 flex items-center justify-center text-emerald-600 font-bold text-xl">
              <Users2 size={28} />
            </div>
            <div>
              <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{community.name}</h3>
              <p className="text-sm text-muted-foreground">{community.description}</p>
            </div>
          </div>
          <button className="p-2 text-muted-foreground hover:bg-muted rounded-xl transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>

        {/* Community Head */}
        <div className="bg-emerald-500/5 rounded-2xl p-4 border border-emerald-500/10 flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-linear-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white text-xs font-bold ring-2 ring-background ring-offset-2">
              {community.head.avatar}
            </div>
            <div>
              <p className="text-xs font-medium text-emerald-600/80 uppercase tracking-tighter">Community Pastor</p>
              <p className="text-sm font-bold">{community.head.name}</p>
            </div>
          </div>
          <button className="text-[10px] uppercase font-bold text-emerald-600 hover:underline tracking-tight">Manage</button>
        </div>

        {/* Small Groups Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronDown size={14} className={`transition-transform duration-300 ${isExpanded ? '' : '-rotate-90'}`} />
              Small Groups ({community.smallGroups.length})
            </button>
            <button className="text-xs font-medium flex items-center gap-1 text-primary hover:text-primary/80 transition-colors">
              <Plus size={14} />
              Add Group
            </button>
          </div>

          <AnimatePresence>
            {isExpanded && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden space-y-3"
              >
                {community.smallGroups.map((group: any) => (
                  <div key={group.id} className="p-4 bg-background/40 border border-border/40 rounded-2xl hover:bg-background/60 transition-all group/sg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-bold text-sm">{group.name}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase font-medium">
                            <Shield size={10} className="text-primary" />
                            {group.head}
                          </span>
                          <span className="text-[10px] text-muted-foreground/50 italic underline">Asst: {group.assistant}</span>
                        </div>
                      </div>
                      <button className="p-1.5 opacity-0 group-hover/sg:opacity-100 text-muted-foreground hover:text-primary transition-all">
                        <Edit2 size={12} />
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-border/30">
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <MapPin size={12} className="text-primary/60" />
                        <span className="truncate">{group.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <Clock size={12} className="text-primary/60" />
                        <span>{group.day}, {group.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="px-6 py-4 bg-muted/20 border-t border-border flex items-center justify-between text-xs">
        <div className="flex items-center gap-4 text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users size={14} />
            {community.groupCount} Groups
          </span>
          <span className="w-1 h-1 rounded-full bg-border" />
          <span>Active Capacity</span>
        </div>
        <button className="font-bold flex items-center gap-1 text-primary hover:translate-x-1 transition-transform">
          Full Overview
          <ChevronRight size={14} />
        </button>
      </div>
    </motion.div>
  );
}
