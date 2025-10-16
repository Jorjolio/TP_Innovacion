import { Plus, Calendar, BarChart3, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

const actions = [
  {
    label: "Registrar Entrenamiento",
    icon: Plus,
    variant: "default" as const,
    href: "/entrenamientos",
  },
  {
    label: "Programar",
    icon: Calendar,
    variant: "outline" as const,
    href: "#",
  },
  {
    label: "Ver Estadísticas",
    icon: BarChart3,
    variant: "outline" as const,
    href: "/progreso",
  },
  {
    label: "Metas",
    icon: Trophy,
    variant: "outline" as const,
    href: "/metas",
  },
]

export function QuickActions() {
  return (
    <Card className="p-6 bg-card border-border">
      <h2 className="text-xl font-bold mb-4">Acciones Rápidas</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <Link key={action.label} href={action.href}>
              <Button variant={action.variant} className="h-auto py-6 flex-col gap-2 w-full">
                <Icon className="h-6 w-6" />
                <span className="text-sm font-medium">{action.label}</span>
              </Button>
            </Link>
          )
        })}
      </div>
    </Card>
  )
}
