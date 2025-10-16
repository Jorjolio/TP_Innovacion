import { Clock, Flame, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const workouts = [
  {
    name: "Fuerza Tren Superior",
    type: "Fuerza",
    duration: "45 min",
    calories: 320,
    date: "Hoy",
    intensity: "Alta",
  },
  {
    name: "Carrera Matutina",
    type: "Cardio",
    duration: "30 min",
    calories: 280,
    date: "Ayer",
    intensity: "Media",
  },
  {
    name: "Día de Piernas",
    type: "Fuerza",
    duration: "60 min",
    calories: 410,
    date: "Hace 2 días",
    intensity: "Alta",
  },
  {
    name: "Sesión HIIT",
    type: "Cardio",
    duration: "25 min",
    calories: 350,
    date: "Hace 3 días",
    intensity: "Alta",
  },
]

export function RecentWorkouts() {
  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Entrenamientos Recientes</h2>
        <a href="#" className="text-sm text-primary font-medium hover:underline">
          Ver Todos
        </a>
      </div>

      <div className="space-y-4">
        {workouts.map((workout, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
          >
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-3">
                <h3 className="font-bold text-lg">{workout.name}</h3>
                <Badge variant="outline" className="text-xs">
                  {workout.type}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{workout.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Flame className="h-4 w-4 text-primary" />
                  <span>{workout.calories} cal</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  <span>{workout.intensity}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">{workout.date}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
