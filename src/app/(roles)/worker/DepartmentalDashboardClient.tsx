'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Activity, Calendar, HeartHandshake,
  ArrowRight, BookOpen, Layers, MessageSquare, PlusCircle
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

export default function DepartmentalDashboardClient() {
  const { roleName } = useRole();
  const departmentName = "Youth Department"; // Mock data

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
          <p className="text-muted-foreground mt-1 text-sm md:text-base">Managing the <span className="font-semibold text-primary">{departmentName}</span>.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-muted text-foreground px-4 py-2.5 rounded-xl font-semibold border border-border hover:bg-muted/80 transition-all flex items-center gap-2">
            <MessageSquare size={18} />
            Message Dept
          </button>
          <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2 group">
            <PlusCircle size={18} />
            Create Sub-Dept
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Dept Members" 
          value="450" 
          trend="+12%" 
          trendUp={true} 
          icon={<Users className="text-blue-500" />} 
          bgColor="bg-blue-500/10" 
        />
        <StatCard 
          title="Sub-Departments" 
          value="5" 
          trend="No change" 
          trendUp={true} 
          icon={<Layers className="text-emerald-500" />} 
          bgColor="bg-emerald-500/10" 
        />
        <StatCard 
          title="Active Volunteers" 
          value="85" 
          trend="+5%" 
          trendUp={true} 
          icon={<HeartHandshake className="text-amber-500" />} 
          bgColor="bg-amber-500/10" 
        />
        <StatCard 
          title="Dept Events" 
          value="3" 
          trend="This Month" 
          trendUp={true} 
          icon={<Calendar className="text-purple-500" />} 
          bgColor="bg-purple-500/10" 
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
        {/* Main Chart Area placeholder */}
        <motion.div variants={itemVariants} className="xl:col-span-2 bg-card rounded-2xl border border-border shadow-sm p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none z-0"></div>
          
          <div className="flex justify-between items-center mb-6 relative z-10">
            <div>
              <h2 className="text-xl font-bold">Department Attendance</h2>
              <p className="text-sm text-muted-foreground">Weekly activity trends</p>
            </div>
            <select className="bg-muted text-foreground text-sm border-none rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-primary/20 outline-none">
              <option>Last 4 Weeks</option>
              <option>Last 3 Months</option>
            </select>
          </div>
          
          <div className="h-64 w-full flex items-end justify-between gap-2 relative z-10 px-2">
            {[60, 85, 75, 95, 80, 70, 90].map((height, i) => (
              <div key={i} className="w-full flex flex-col justify-end gap-1 h-full group relative">
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                  Day {i+1}: {height * 10}
                </div>
                
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 1, delay: i * 0.05 }}
                  className="w-full bg-linear-to-t from-primary/80 to-indigo-400 rounded-t-sm group-hover:from-primary group-hover:to-indigo-300 transition-colors"
                ></motion.div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-muted-foreground font-medium relative z-10 px-2">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </motion.div>

        {/* Recent Activity Feed */}
        <motion.div variants={itemVariants}>
          <ActivityFeed title="Department Activity">
            <ActivityItem 
              icon={<Users size={16} />} 
              iconBg="bg-blue-500/10 text-blue-500"
              title="New Member Joined" 
              desc="John Doe joined the Teen Ministry sub-dept." 
              time="1h ago" 
            />
            <ActivityItem 
              icon={<Activity size={16} />} 
              iconBg="bg-amber-500/10 text-amber-500"
              title="Attendance Marked" 
              desc="Friday rehearsal attendance submitted." 
              time="4h ago" 
            />
            <ActivityItem 
              icon={<MessageSquare size={16} />} 
              iconBg="bg-indigo-500/10 text-indigo-500"
              title="Message Sent" 
              desc="Broadcast sent to all sub-dept heads." 
              time="Yesterday" 
            />
            <ActivityItem 
              icon={<PlusCircle size={16} />} 
              iconBg="bg-emerald-500/10 text-emerald-500"
              title="New Sub-Dept" 
              desc="Vocals & Arts sub-department created." 
              time="2 days ago" 
            />
          </ActivityFeed>
        </motion.div>
      </div>
    </motion.div>
  );
}
