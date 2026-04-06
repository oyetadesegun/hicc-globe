import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";
import Link from "next/link";

export const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 300, damping: 24 }
  }
};

export  function StatCard({ 
  title, 
  value, 
  trend, 
  trendUp, 
  icon, 
  bgColor,
  href
}: { 
  title: string, 
  value: string, 
  trend: string, 
  trendUp: boolean, 
  icon: React.ReactNode, 
  bgColor: string,
  href?: string
}) {
  return (
    <Link href={href || '#'}>
    <motion.div variants={itemVariants} className="bg-card rounded-2xl border border-border shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] p-6 relative overflow-hidden group hover:border-primary/30 transition-colors">
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-linear-to-br from-transparent to-muted/50 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className={`p-3 rounded-xl ${bgColor}`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${trendUp ? 'text-emerald-600 bg-emerald-500/10' : 'text-rose-600 bg-rose-500/10'} ${trend === 'Next 30 days' ? 'text-blue-600 bg-blue-500/10' : ''}`}>
          {trend !== 'Next 30 days' && (trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />)}
          <span>{trend}</span>
        </div>
      </div>
      
      <div className="relative z-10">
        <h3 className="text-muted-foreground text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-extrabold text-foreground tracking-tight">{value}</p>
      </div>
    </motion.div>
    </Link>
  );
}
