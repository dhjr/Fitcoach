'use client'

import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  description?: string
  color?: 'primary' | 'secondary' | 'accent' | 'success'
}

export function StatsCard({ title, value, icon: Icon, description, color = 'primary' }: StatsCardProps) {
  const colorMap = {
    primary: 'text-emerald-400 bg-emerald-400/10',
    secondary: 'text-cyan-400 bg-cyan-400/10',
    accent: 'text-lime-400 bg-lime-400/10',
    success: 'text-emerald-500 bg-emerald-500/10',
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-6 rounded-2xl overflow-hidden relative group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={cn("p-2 rounded-lg", colorMap[color])}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">{title}</h3>
        <p className="text-3xl font-bold mt-1 tracking-tight text-slate-100">{value}</p>
        {description && (
          <p className="text-xs text-slate-500 mt-2 font-medium">{description}</p>
        )}
      </div>
      
      {/* Subtle hover decoration */}
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-brand-primary opacity-0 group-hover:opacity-[0.05] rounded-full transition-all duration-500 blur-2xl" />
    </motion.div>
  )
}
