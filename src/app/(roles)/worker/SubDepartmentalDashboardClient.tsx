'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Activity, Calendar, HeartHandshake,
  MessageSquare, PlusCircle, CheckCircle2
} from 'lucide-react';
import { StatCard, itemVariants } from '@/src/components/StatsCards';
import { useRole } from '@/src/contexts/RoleContext';
import { ActivityItem, ActivityFeed } from '@/src/components/ActivityFeed';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { 
      staggerChildren: 0.1 
    }
  }
};

export default function SubDepartmentalDashboardClient() {
  const { roleName } = useRole();
  const subDeptName = "Teen Ministry"; // Mock data

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, {roleName}!</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">Managing the <span className="font-semibold text-indigo-500">{subDeptName}</span> sub-department.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-muted text-foreground px-4 py-2.5 rounded-xl font-semibold border border-border hover:bg-muted/80 transition-all flex items-center gap-2">
            <MessageSquare size={18} />
            Contact Workers
          </button>
          <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2 group">
            <CheckCircle2 size={18} />
            Mark Attendance
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          title="Sub-Dept Members" 
          value="120" 
          trend="+8%" 
          trendUp={true} 
          icon={<Users className="text-indigo-500" />} 
          bgColor="bg-indigo-500/10" 
        />
        <StatCard 
          title="Active Workers" 
          value="18" 
          trend="+2" 
          trendUp={true} 
          icon={<HeartHandshake className="text-emerald-500" />} 
          bgColor="bg-emerald-500/10" 
        />
        <StatCard 
          title="Pending Approvals" 
          value="4" 
          trend="New members" 
          trendUp={false} 
          icon={<PlusCircle className="text-amber-500" />} 
          bgColor="bg-amber-500/10" 
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
        {/* Recent Activity Feed */}
        <motion.div variants={itemVariants} className="xl:col-span-2">
          <ActivityFeed title="Sub-Department Activity">
            <ActivityItem 
              icon={<Users size={16} />} 
              iconBg="bg-blue-500/10 text-blue-500"
              title="New Member Registered" 
              desc="Alex River joined Teen Ministry." 
              time="2h ago" 
            />
            <ActivityItem 
              icon={<Calendar size={16} />} 
              iconBg="bg-purple-500/10 text-purple-500"
              title="Rehearsal Scheduled" 
              desc="Next rehearsal set for Saturday 4PM." 
              time="Yesterday" 
            />
            <ActivityItem 
              icon={<CheckCircle2 size={16} />} 
              iconBg="bg-emerald-500/10 text-emerald-500"
              title="Attendance Verified" 
              desc="Past Sunday's attendance report approved." 
              time="2 days ago" 
            />
          </ActivityFeed>
        </motion.div>

        {/* Small Analytics/Info Card */}
        <motion.div variants={itemVariants} className="bg-card rounded-2xl border border-border shadow-sm p-6 relative overflow-hidden h-fit">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <h3 className="text-lg font-bold mb-4">Quick Insights</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Monthly Retention</span>
              <span className="font-bold text-emerald-600">92%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
              <div className="bg-emerald-500 h-full w-[92%]"></div>
            </div>
            
            <div className="flex justify-between items-center text-sm pt-2">
              <span className="text-muted-foreground">Worker Attendance</span>
              <span className="font-bold text-primary">85%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
              <div className="bg-primary h-full w-[85%]"></div>
            </div>
          </div>
          <button className="w-full mt-6 py-2 rounded-xl bg-muted text-foreground text-sm font-semibold border border-border hover:bg-muted/80 transition-colors">
            View Analytics Report
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
