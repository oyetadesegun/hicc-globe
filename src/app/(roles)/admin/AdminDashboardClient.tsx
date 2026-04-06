'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Activity, Calendar, HeartHandshake,
  TrendingUp, TrendingDown, Clock, ArrowRight, BookOpen 
} from 'lucide-react';
import{ StatCard, itemVariants } from '@/src/components/StatsCards';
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


interface AdminDashboardClientProps {
  totalMembers: number;
}

export default function AdminDashboardClient({ totalMembers }: AdminDashboardClientProps) {
  const { roleName } = useRole();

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
          <p className="text-muted-foreground mt-1 text-sm md:text-base">Here is your church global overview for today.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2 group">
          Create Event
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Members" 
          value={totalMembers.toLocaleString()} 
          trend="+5.2%" 
          trendUp={true} 
          icon={<Users className="text-blue-500" />} 
          bgColor="bg-blue-500/10" 
        />
        <StatCard 
          title="Total Workers" 
          value="24" 
          trend="+2.1%" 
          trendUp={true} 
          icon={<HeartHandshake className="text-emerald-500" />} 
          bgColor="bg-emerald-500/10" 
          href="/admin/departments"
        />
        <StatCard 
          title="Small Groups" 
          value="142" 
          trend="-1.4%" 
          trendUp={false} 
          icon={<HeartHandshake className="text-amber-500" />} 
          bgColor="bg-amber-500/10" 
        />
        <StatCard 
          title="Upcoming Events" 
          value="12" 
          trend="Next 30 days" 
          trendUp={true} 
          icon={<Calendar className="text-purple-500" />} 
          bgColor="bg-purple-500/10" 
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
        {/* Main Chart Area */}
        <motion.div variants={itemVariants} className="xl:col-span-2 bg-card rounded-2xl border border-border shadow-sm p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none z-0"></div>
          
          <div className="flex justify-between items-center mb-6 relative z-10">
            <div>
              <h2 className="text-xl font-bold">Attendance Trends</h2>
              <p className="text-sm text-muted-foreground">Sunday service vs Midweek service</p>
            </div>
            <select className="bg-muted text-foreground text-sm border-none rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-primary/20 outline-none">
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
          </div>
          
          {/* Placeholder for actual chart */}
          <div className="h-64 w-full flex items-end justify-between gap-2 relative z-10 px-2">
            {[40, 60, 45, 70, 65, 80, 75, 90, 85, 95, 80, 100].map((height, i) => (
              <div key={i} className="w-full flex flex-col justify-end gap-1 h-full group relative">
                {/* Tooltip on hover */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                  Wk {i+1}: {height * 30}
                </div>
                
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 1, delay: i * 0.05 }}
                  className="w-full bg-linear-to-t from-primary/80 to-indigo-400 rounded-t-sm group-hover:from-primary group-hover:to-indigo-300 transition-colors"
                ></motion.div>
                <div className="w-full bg-muted-foreground/20 rounded-t-sm" style={{ height: `${height * 0.6}%` }}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-muted-foreground font-medium relative z-10 px-2">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
          </div>
        </motion.div>

        {/* Recent Activity Feed */}
        <motion.div variants={itemVariants}>
          <ActivityFeed>
            <ActivityItem 
              icon={<Users size={16} />} 
              iconBg="bg-blue-500/10 text-blue-500"
              title="New member registered" 
              desc="Sarah Jenkins joined Gbagada Community." 
              time="2h ago" 
            />
            <ActivityItem 
              icon={<BookOpen size={16} />} 
              iconBg="bg-purple-500/10 text-purple-500"
              title="Sermon Uploaded" 
              desc="'The Power of Grace' by Pastor David." 
              time="5h ago" 
            />
            <ActivityItem 
              icon={<HeartHandshake size={16} />} 
              iconBg="bg-rose-500/10 text-rose-500"
              title="Prayer Request" 
              desc="Michael posted a new public prayer request." 
              time="Yesterday" 
            />
            <ActivityItem 
              icon={<Calendar size={16} />} 
              iconBg="bg-emerald-500/10 text-emerald-500"
              title="Event Created" 
              desc="Youth Retreat 2026 scheduled for August." 
              time="Yesterday" 
            />
            <ActivityItem 
              icon={<Activity size={16} />} 
              iconBg="bg-amber-500/10 text-amber-500"
              title="Attendance Marked" 
              desc="Midweek Service attendance submitted." 
              time="2 days ago" 
            />
          </ActivityFeed>
        </motion.div>
      </div>
    </motion.div>
  );
}



