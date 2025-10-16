import { Header } from "@/components/header"
import { StatsGrid } from "@/components/stats-grid"
import { RecentWorkouts } from "@/components/recent-workouts"
import { QuickActions } from "@/components/quick-actions"
import { WeeklyProgress } from "@/components/weekly-progress"
import { WorkoutPlanner } from "@/components/workout-planner"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">Bienvenido de Nuevo, &quot;NOMBRE&quot; </h1>
          <p className="text-muted-foreground text-lg">Rastrea tu progreso y alcanza tus metas</p>
        </div>

        <StatsGrid />
        <QuickActions />
        <WeeklyProgress />
        <RecentWorkouts />
        <WorkoutPlanner />
      </main>
    </div>
  )
}
