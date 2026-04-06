'use client';

import React from 'react';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export const activityItemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: { 
    x: 0, 
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 300, damping: 24 }
  }
};

interface ActivityItemProps {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  desc: string;
  time: string;
}

export function ActivityItem({ 
  icon, 
  iconBg, 
  title, 
  desc, 
  time 
}: ActivityItemProps) {
  return (
    <motion.div variants={activityItemVariants} className="flex gap-4 group">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${iconBg} shadow-sm group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex justify-between items-start">
          <p className="text-sm font-bold text-foreground">{title}</p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock size={12} />
            <span>{time}</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">{desc}</p>
      </div>
    </motion.div>
  );
}

export function ActivityFeed({ children, title = "Recent Activity" }: { children?: React.ReactNode, title?: string }) {
  return (
    <div className="bg-card/40 backdrop-blur-xl rounded-3xl border border-border mt-4 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">{title}</h2>
        <button className="text-sm text-primary hover:underline font-bold">View All</button>
      </div>
      
      <div className="space-y-6">
        {children || (
          <div className="py-12 flex flex-col items-center justify-center gap-3 text-muted-foreground/40 italic">
             <Clock size={32} />
             <p className="text-sm font-medium">No recent updates.</p>
          </div>
        )}
      </div>
    </div>
  );
}
