import { Header } from "@/components/header"
import { RecentWorkouts } from "@/components/recent-workouts"
import { Card } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"

export default function ProgresoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Progreso</h1>
          </div>
          <p className="text-muted-foreground text-lg">Revisa tu historial de entrenamientos</p>
        </div>

        <RecentWorkouts />

        <Card className="p-6 bg-card border-border">
          <h2 className="text-xl font-bold mb-4">Estadísticas Generales</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Total Entrenamientos</p>
              <p className="text-2xl font-bold">24</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Calorías Quemadas</p>
              <p className="text-2xl font-bold">8,450</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Tiempo Total</p>
              <p className="text-2xl font-bold">18.5h</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Racha Actual</p>
              <p className="text-2xl font-bold">7 días</p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}
