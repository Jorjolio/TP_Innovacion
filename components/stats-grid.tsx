import { Activity, Flame, Target, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"

const stats = [
  {
    label: "Días Activos",
    value: "24",
    change: "+12%",
    icon: Activity,
    trend: "up",
  },
  {
    label: "Calorías Quemadas",
    value: "12,450",
    change: "+8%",
    icon: Flame,
    trend: "up",
  },
  {
    label: "Entrenamientos",
    value: "38",
    change: "+15%",
    icon: Target,
    trend: "up",
  },
  {
    label: "Récords Personales",
    value: "7",
    change: "+3",
    icon: TrendingUp,
    trend: "up",
  },
]

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="p-6 bg-card border-border hover:border-primary/50 transition-colors">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                <p className="text-sm text-primary font-medium">{stat.change} este mes</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-lg">
                <Icon className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
