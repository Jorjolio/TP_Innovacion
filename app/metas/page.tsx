"use client"

import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Target, TrendingUp, Zap, Heart, Trophy, Plus } from "lucide-react"
import { useState } from "react"

export default function MetasPage() {
  const [customGoal, setCustomGoal] = useState({
    name: "",
    target: "",
    timeframe: "",
    category: "",
  })

  const averageGoals = [
    {
      icon: TrendingUp,
      title: "Pérdida de Peso",
      target: "5-10 kg en 3 meses",
      description: "Meta promedio para pérdida de peso saludable",
      color: "text-orange-500",
    },
    {
      icon: Zap,
      title: "Ganancia Muscular",
      target: "3-5 kg en 4 meses",
      description: "Meta promedio para aumento de masa muscular",
      color: "text-red-500",
    },
    {
      icon: Heart,
      title: "Mejorar Resistencia",
      target: "Correr 5km en 30 min",
      description: "Meta promedio para mejorar capacidad cardiovascular",
      color: "text-orange-500",
    },
    {
      icon: Trophy,
      title: "Fuerza General",
      target: "Aumentar 20% en levantamientos",
      description: "Meta promedio para incrementar fuerza",
      color: "text-red-500",
    },
  ]

  const handleCreateGoal = () => {
    if (customGoal.name && customGoal.target && customGoal.timeframe && customGoal.category) {
      console.log("Nueva meta creada:", customGoal)
      // Aquí se podría guardar la meta
      setCustomGoal({ name: "", target: "", timeframe: "", category: "" })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Metas Promedio Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Target className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight">Metas Promedio</h1>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {averageGoals.map((goal, index) => {
              const Icon = goal.icon
              return (
                <Card key={index} className="p-6 hover:border-primary transition-colors cursor-pointer">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <Icon className={`h-8 w-8 ${goal.color}`} />
                      <Button size="sm" variant="outline">
                        Seleccionar
                      </Button>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{goal.title}</h3>
                      <p className="text-sm text-primary font-semibold mb-2">{goal.target}</p>
                      <p className="text-xs text-muted-foreground">{goal.description}</p>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Meta Personalizada Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Plus className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold tracking-tight">Crear Meta Personalizada</h2>
          </div>

          <Card className="p-6 md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="goal-name">Nombre de la Meta</Label>
                <Input
                  id="goal-name"
                  placeholder="Ej: Correr mi primera maratón"
                  value={customGoal.name}
                  onChange={(e) => setCustomGoal({ ...customGoal, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal-category">Categoría</Label>
                <Select
                  value={customGoal.category}
                  onValueChange={(value) => setCustomGoal({ ...customGoal, category: value })}
                >
                  <SelectTrigger id="goal-category">
                    <SelectValue placeholder="Selecciona una categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="peso">Pérdida de Peso</SelectItem>
                    <SelectItem value="musculo">Ganancia Muscular</SelectItem>
                    <SelectItem value="resistencia">Resistencia</SelectItem>
                    <SelectItem value="fuerza">Fuerza</SelectItem>
                    <SelectItem value="flexibilidad">Flexibilidad</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal-target">Objetivo Específico</Label>
                <Input
                  id="goal-target"
                  placeholder="Ej: Perder 10 kg, Correr 10 km"
                  value={customGoal.target}
                  onChange={(e) => setCustomGoal({ ...customGoal, target: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal-timeframe">Plazo de Tiempo</Label>
                <Select
                  value={customGoal.timeframe}
                  onValueChange={(value) => setCustomGoal({ ...customGoal, timeframe: value })}
                >
                  <SelectTrigger id="goal-timeframe">
                    <SelectValue placeholder="Selecciona un plazo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1mes">1 mes</SelectItem>
                    <SelectItem value="2meses">2 meses</SelectItem>
                    <SelectItem value="3meses">3 meses</SelectItem>
                    <SelectItem value="6meses">6 meses</SelectItem>
                    <SelectItem value="1ano">1 año</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button onClick={handleCreateGoal} size="lg" className="gap-2">
                <Plus className="h-5 w-5" />
                Crear Meta
              </Button>
            </div>
          </Card>
        </section>

        {/* Mis Metas Activas */}
        <section>
          <h2 className="text-2xl font-bold tracking-tight mb-6">Mis Metas Activas</h2>
          <Card className="p-6">
            <div className="text-center py-8 text-muted-foreground">
              <Target className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No tienes metas activas. Selecciona una meta promedio o crea una personalizada.</p>
            </div>
          </Card>
        </section>
      </main>
    </div>
  )
}
