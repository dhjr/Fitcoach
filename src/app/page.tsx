'use client'

import { useState, useEffect } from 'react'
import { 
  Flame, 
  Calendar, 
  Dumbbell, 
  TrendingUp, 
  LayoutDashboard,
  Settings,
  Bell,
  Search
} from 'lucide-react'
import { StatsCard } from '@/components/StatsCard'
import { WorkoutForm } from '@/components/WorkoutForm'
import { WorkoutList } from '@/components/WorkoutList'
import { AIModule } from '@/components/AIModule'
import { cn } from '@/lib/utils'

export default function Dashboard() {
  const [workouts, setWorkouts] = useState([])
  const [stats, setStats] = useState({
    streak: 0,
    workoutsThisWeek: 0,
    mostFrequentActivity: 'Loading...',
    totalMinutes: 0
  })
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    try {
      const [workoutsRes, statsRes] = await Promise.all([
        fetch('/api/workouts'),
        fetch('/api/stats')
      ])
      const workoutsData = await workoutsRes.json()
      const statsData = await statsRes.json()
      
      setWorkouts(workoutsData)
      setStats(statsData)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="flex min-h-screen bg-bg-deep">
      {/* Sidebar - Hidden on mobile */}
      <aside className="w-64 border-r border-slate-800 p-6 space-y-8 sticky top-0 h-screen hidden lg:block bg-slate-950/50">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Dumbbell className="text-black w-6 h-6" />
          </div>
          <span className="font-black text-2xl tracking-tight italic text-slate-100">FIT<span className="text-brand-primary">COACH</span></span>
        </div>

        <nav className="space-y-1">
          <SidebarLink icon={LayoutDashboard} label="Dashboard" active />
          <SidebarLink icon={Calendar} label="Schedule" />
          <SidebarLink icon={TrendingUp} label="Progress" />
          <SidebarLink icon={Settings} label="Settings" />
        </nav>

        <div className="absolute bottom-10 left-6 right-6 p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
          <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-sm text-slate-400 mb-4">Unlock advanced AI analysis and personal coaching.</p>
          <button className="w-full py-2 bg-brand-primary text-black rounded-lg text-xs font-bold hover:bg-brand-accent transition-colors">Upgrade</button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col p-4 lg:p-10 max-w-[1600px] mx-auto w-full gap-8">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tight text-slate-100">Welcome back, <span className="gradient-text">Athlete!</span></h1>
            <p className="text-slate-400 font-medium">Here's what's happening with your fitness goals today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                placeholder="Search workouts..." 
                className="bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500/50 transition-all w-64"
              />
            </div>
            <button className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl transition-all relative">
              <Bell className="w-5 h-5 text-slate-400" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-emerald-500 rounded-full border-2 border-bg-deep" />
            </button>
            <WorkoutForm onSuccess={fetchData} />
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatsCard 
            title="Current Streak" 
            value={`${stats.streak} Days`} 
            icon={Flame} 
            description={stats.streak > 0 ? "You're on fire! Keep it up." : "Start a streak today!"}
            color="secondary"
          />
          <StatsCard 
            title="Weekly Workouts" 
            value={stats.workoutsThisWeek} 
            icon={Calendar} 
            description="Target: 5 per week"
            color="primary"
          />
          <StatsCard 
            title="Top Activity" 
            value={stats.mostFrequentActivity} 
            icon={Dumbbell} 
            description="Consistency is key"
            color="accent"
          />
          <StatsCard 
            title="Total Time" 
            value={`${stats.totalMinutes}m`} 
            icon={TrendingUp} 
            description="All-time effort"
            color="success"
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          {/* Main Feed */}
          <div className="xl:col-span-2 space-y-8">
            <WorkoutList workouts={workouts} />
          </div>

          {/* AI Sidebar */}
          <div className="space-y-8">
            <AIModule />
            
            <div className="solid-card p-8 rounded-3xl overflow-hidden relative">
              <h3 className="font-bold text-lg mb-4 text-emerald-400">Fitness Tip</h3>
              <p className="text-sm text-slate-400 leading-relaxed italic">
                "Hydration is just as important as the workout itself. Aim for at least 3 liters of water on training days to maximize recovery."
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                <div className="w-1.5 h-1.5 bg-slate-800 rounded-full" />
                <div className="w-1.5 h-1.5 bg-slate-800 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SidebarLink({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <a href="#" className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all group",
      active ? "bg-emerald-500/10 text-emerald-400" : "text-slate-500 hover:bg-slate-900 hover:text-slate-100"
    )}>
      <Icon className={cn("w-5 h-5", active ? "text-emerald-400" : "text-slate-600 group-hover:text-emerald-500")} />
      {label}
    </a>
  )
}
