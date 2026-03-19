'use client'

import { format } from 'date-fns'
import { Activity, Clock, Calendar as CalendarIcon } from 'lucide-react'
import { motion } from 'framer-motion'

interface Workout {
  id: string
  activityType: string
  duration: number
  date: string
}

interface WorkoutListProps {
  workouts: Workout[]
}

export function WorkoutList({ workouts }: WorkoutListProps) {
  if (workouts.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-12 text-center">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
          <Activity className="w-8 h-8 text-white/20" />
        </div>
        <h3 className="text-lg font-medium text-white/60">No workouts logged yet</h3>
        <p className="text-sm text-white/40 mt-1">Start by clicking the "Log Workout" button above.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold px-1">Recent Activity</h2>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid gap-4"
      >
        {workouts.map((workout, index) => (
          <motion.div 
            key={workout.id} 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 group cursor-default"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-violet-400/10 rounded-xl flex items-center justify-center group-hover:bg-violet-400/20 transition-colors">
                <Activity className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg">{workout.activityType}</h4>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-white/40">
                    <Clock className="w-3.5 h-3.5" />
                    {workout.duration} mins
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-white/40">
                    <CalendarIcon className="w-3.5 h-3.5" />
                    {format(new Date(workout.date), 'MMM d, yyyy')}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="h-1 w-24 bg-white/5 rounded-full overflow-hidden">
               <div 
                className="h-full gradient-bg transition-all duration-1000" 
                style={{ width: `${Math.min(100, (workout.duration / 60) * 100)}%` }} 
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
