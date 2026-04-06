"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  History, LayoutDashboard, Users, BookOpen, 
  Bell, Search, Menu, FileText, ShieldCheck, UserCheck, Users2, LayoutGrid, HeartHandshake, Layers,
  MessageSquare,
  Calendar,
  LogOut,
  Settings
} from 'lucide-react';
import Image from 'next/image';
import { useRole } from '@/src/contexts/RoleContext';
import ActionMenu, { ActionMenuItem } from './admin/ActionMenu';

export default function Sidebar() {
  const pathname = usePathname();
  const { role, roleName } = useRole();

  const isLeader = role === 'DEPT_HEAD' || role === 'SUB_DEPT_HEAD' || role === 'COMMUNITY_HEAD' || role === 'SMALL_GROUP_HEAD';

  // Main navigation for current role perspective
  const mainNavItems = [
    { icon: <MessageSquare size={20} />, label: 'Messages', href: '/worker/messages', active: pathname === '/worker/messages' },
    { icon: <Calendar size={20} />, label: 'Calendar', href: '/worker/events', active: pathname === '/worker/events' },
    { icon: <Layers size={20} />, label: 'Organogram', href: '/worker/organogram', active: pathname === '/worker/organogram' },
  ];

  const adminNavItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Global Overview', href: '/admin', active: pathname === '/admin' },
    { icon: <Users size={20} />, label: 'All Members', href: '/admin/members', active: pathname === '/admin/members' },
    { icon: <Calendar size={20} />, label: 'Events', href: '/admin/events', active: pathname === '/admin/events' },
    { icon: <FileText size={20} />, label: 'Forms', href: '/admin/forms', active: pathname === '/admin/forms' },
  ];

  const memberNavItems = [
    { icon: <LayoutDashboard size={20} />, label: 'My Dashboard', href: '/member', active: pathname === '/member' },
    { icon: <BookOpen size={20} />, label: 'Sermons', href: '/member/sermons', active: pathname === '/member/sermons' },
    { icon: <Calendar size={20} />, label: 'Events', href: '/member/events', active: pathname === '/member/events' },
    { icon: <MessageSquare size={20} />, label: 'Messages', href: '/member/messages', active: pathname === '/member/messages' },
  ];

  // Specific management items for headers - strictly following user request
  const managementNavItems: { icon: React.ReactNode, label: string, href: string, active: boolean }[] = [];

  if (role === 'DEPT_HEAD' || role === 'SUB_DEPT_HEAD' || role === 'COMMUNITY_HEAD' || role === 'SMALL_GROUP_HEAD') {
    managementNavItems.push({ icon: <LayoutGrid size={20} />, label: 'Overview', href: '/worker', active: pathname === '/worker' });
    managementNavItems.push({ icon: <Users size={20} />, label: 'Dept members', href: '/worker/members', active: pathname === '/worker/members' });
  }

  // Fellowship (Fluid membership)
  const fellowshipNavItems = [
    { icon: <UserCheck size={20} />, label: 'My Small Group', href: '/member/small-group', active: pathname === '/member/small-group' },
  ];

  const navItemsToShow = role === 'ADMIN' ? adminNavItems : role === 'MEMBER' ? memberNavItems : mainNavItems;
  const baseHref = role === 'ADMIN' ? '/admin' : role === 'MEMBER' ? '/member' : '/worker';

  return (
    <aside className="w-72 bg-card border-r border-border flex-col hidden md:flex sticky top-0 h-screen z-20">
      <div className="p-6 border-b border-border mb-2">
        <Link href={baseHref} className="flex items-center gap-3 group">
          <div className="p-1 rounded-xl group-hover:scale-110 transition-transform bg-primary/5">
            <Image 
              src="/logo.png" 
              alt="Harvesters Logo" 
              width={32} 
              height={32} 
              className="w-8 h-8 object-contain"
            />
          </div>
          <span className="font-bold text-lg tracking-tight">Harvesters</span>
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-muted-foreground px-4 mb-3 uppercase tracking-wider mt-4">Dashboard</p>
          {navItemsToShow.map((item, index) => (
            <NavItem 
              key={index}
              icon={item.icon}
              label={item.label}
              href={item.href}
              active={item.active}
            />
          ))}
        </div>
        
        {managementNavItems.length > 0 && (
          <div className="px-3 mb-6 mt-8">
            <p className="px-4 mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">
              My Department
            </p>
            <div className="space-y-1">
              {managementNavItems.map((item, index) => (
                <NavItem key={index} {...item} />
              ))}
            </div>
          </div>
        )}

        {(isLeader || role === 'MEMBER') && (
          <div className="space-y-1 mt-8">
            <p className="text-xs font-semibold text-muted-foreground px-4 mb-3 uppercase tracking-wider">My Fellowship</p>
            {fellowshipNavItems.map((item, index) => (
              <NavItem 
                key={index}
                icon={item.icon}
                label={item.label}
                href={item.href}
                active={item.active}
              />
            ))}
          </div>
        )}

        {role === 'ADMIN' && (
          <div className="space-y-1 mt-8">
            <p className="text-xs font-semibold text-muted-foreground px-4 mb-3 uppercase tracking-wider">Church Structure</p>
            <NavItem 
              icon={<div className="w-5 h-5 rounded bg-primary/20 flex items-center justify-center text-primary text-[10px] font-bold">D</div>} 
              label="Departments" 
              href="/admin/departments" 
              active={pathname === '/admin/departments'} 
            />
            <NavItem 
              icon={<div className="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center text-emerald-600 text-[10px] font-bold">S</div>} 
              label="Small Groups" 
              href="/admin/small-groups" 
              active={pathname === '/admin/small-groups'} 
            />
            <NavItem 
              icon={<div className="w-5 h-5 rounded bg-amber-500/20 flex items-center justify-center text-amber-600 text-[10px] font-bold">O</div>} 
              label="Organogram" 
              href="/admin/organogram" 
              active={pathname === '/admin/organogram'} 
            />
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-border bg-muted/20 relative">
        <UserCard 
          role={role} 
          roleName={roleName} 
          baseHref={baseHref} 
          pathname={pathname}
        />
      </div>
    </aside>
  );
}

function UserCard({ 
  role, 
  roleName, 
  baseHref, 
  pathname 
}: { 
  role: string, 
  roleName: string, 
  baseHref: string, 
  pathname: string 
}) {
  const [isOpen, setIsOpen] = React.useState(false);

  const displayRole = role === 'ADMIN' ? 'Super Admin' : roleName;
  const displayEmail = role === 'ADMIN' ? 'admin@harvesters.com' : `${role.toLowerCase()}@harvesters.com`;

  const menuItems: ActionMenuItem[] = [
    { 
      icon: <Settings size={18} />, 
      label: 'Settings', 
      href: `${baseHref}/settings`,
      active: pathname === `${baseHref}/settings`
    },
    { 
      icon: <LogOut size={18} />, 
      label: 'Sign Out', 
      href: '/',
      variant: 'danger' 
    }
  ];

  return (
    <div className="relative">
      <ActionMenu 
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={menuItems}
        className="bottom-full left-0 w-full mb-2"
      />

      {/* Main Card */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 px-4 py-3 bg-background hover:bg-muted/50 rounded-xl border border-border shadow-sm transition-all active:scale-[0.98]"
      >
        <div className="w-10 h-10 rounded-full bg-linear-to-tr from-primary to-purple-600 flex items-center justify-center text-white font-bold shrink-0 shadow-lg shadow-primary/20">
          {role.substring(0, 2).toUpperCase()}
        </div>
        <div className="overflow-hidden text-left">
          <p className="text-sm font-bold truncate tracking-tight">{displayRole}</p>
          <p className="text-[10px] text-muted-foreground truncate font-medium">{displayEmail}</p>
        </div>
      </button>
    </div>
  );
}

function NavItem({ 
  icon, 
  label, 
  href,
  active, 
  textClass 
}: { 
  icon: React.ReactNode, 
  label: string, 
  href: string,
  active?: boolean, 
  textClass?: string
}) {
  return (
    <Link 
      href={href} 
      className={`
        flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group
        ${active 
          ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 font-medium' 
          : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground'}
      `}
    >
      <div className="flex items-center gap-3">
        <span className={`${active ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-primary'} transition-colors`}>
          {icon}
        </span>
        <span className={`text-sm ${textClass || ''}`}>{label}</span>
      </div>
    </Link>
  );
}
