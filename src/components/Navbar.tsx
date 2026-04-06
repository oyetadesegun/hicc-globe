"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, Search, Menu, Heart, ChevronDown, User, Shield, Briefcase, Users2, LayoutGrid, Check, Layers
} from 'lucide-react';
import { useRole, Role } from '@/src/contexts/RoleContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Navbar() {
  const router = useRouter();
  const { role, setRole, roleName } = useRole();
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsRoleMenuOpen(false);
      }
    }
    
    if (isRoleMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isRoleMenuOpen]);

  const roles: { id: Role; name: string; icon: React.ReactNode ; link: string}[] = [
    { id: 'ADMIN', name: 'Super Admin', icon: <Shield size={16} />, link: '/admin' },
    { id: 'DEPT_HEAD', name: 'Dept Head', icon: <Briefcase size={16} />, link: '/worker' },
    { id: 'SUB_DEPT_HEAD', name: 'Sub-Dept Head', icon: <Layers size={16} />, link: '/worker' },
    { id: 'COMMUNITY_HEAD', name: 'Community Head', icon: <Users2 size={16} />, link: '/worker' },
    { id: 'SMALL_GROUP_HEAD', name: 'Small Group Head', icon: <LayoutGrid size={16} />, link: '/worker' },
    { id: 'MEMBER', name: 'Regular User', icon: <User size={16} />, link: '/member' },
  ];

  return (
    <header className="h-20 bg-card/80 backdrop-blur-md border-b border-border flex items-center justify-between px-6 sticky top-0 z-50">
      {/* Mobile & Desktop Logo Area */}
      <div className="flex items-center gap-4">
        <div className="flex items-center md:hidden">
          <button className="p-2 -ml-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
            <Menu size={24} />
          </button>
        </div>
        
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => router.push('/')}>
          <div className="p-1 rounded-xl group-hover:scale-110 transition-transform">
            <Image 
              src="/logo.png" 
              alt="Harvesters Logo" 
              width={40} 
              height={40} 
              className="w-10 h-10 object-contain"
            />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">Harvesters</span>
        </div>
      </div>
      <div className="hidden md:flex items-center w-full max-w-md ml-8">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search members, sermons, events..." 
            className="w-full pl-10 pr-4 py-2.5 bg-muted/50 border-none outline-none focus:ring-2 focus:ring-primary/20 rounded-xl text-sm transition-all shadow-inner"
          />
          <div className="absolute inset-y-0 right-2 flex items-center">
            <kbd className="hidden lg:inline-flex items-center border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground rounded tracking-widest uppercase">
              Ctrl K
            </kbd>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-3 sm:gap-4 ml-auto">
        {/* Role Switcher */}
        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
            className="flex items-center gap-2 px-3 py-2 bg-primary/5 hover:bg-primary/10 border border-primary/10 rounded-xl transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              {roles.find(r => r.id === role)?.icon || <User size={18} />}
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-[10px] font-bold uppercase tracking-wider text-primary opacity-70 leading-none">Viewing As</p>
              <p className="text-xs font-bold text-foreground leading-tight">{roleName}</p>
            </div>
            <ChevronDown size={14} className={`text-muted-foreground transition-transform duration-300 ${isRoleMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isRoleMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-56 bg-card border border-border shadow-2xl rounded-2xl overflow-hidden z-10 py-1.5"
              >
                <div className="px-3 py-1.5 mb-1.5 border-b border-border">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Select Mode</p>
                </div>
                {roles.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setRole(r.id);
                      setIsRoleMenuOpen(false);
                      router.push(r.link);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 text-sm transition-colors hover:bg-muted group/item ${role === r.id ? 'text-primary font-bold bg-primary/5' : 'text-foreground/80'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-1.5 rounded-lg transition-colors ${role === r.id ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground group-hover/item:bg-primary/10 group-hover/item:text-primary'}`}>
                        {r.icon}
                      </div>
                      {r.name}
                    </div>
                    {role === r.id && <Check size={14} className="text-primary" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-8 w-px bg-border mx-1"></div>

        <button className="relative p-2.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors group">
          <Bell size={20} className="group-hover:animate-[wiggle_1s_ease-in-out_infinite]" />
          <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-red-500 border-2 border-card"></span>
        </button>
      </div>
    </header>
  );
}
