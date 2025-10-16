"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dumbbell, Plus, Clock, Zap, Star, ArrowLeft, Eye } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const machines = [
  { name: "Press de Banca", category: "Pecho", intensity: "Alta", time: "10 min" },
  { name: "Sentadilla", category: "Piernas", intensity: "Alta", time: "10 min" },
  { name: "Remo con Barra", category: "Espalda", intensity: "Media", time: "10 min" },
  { name: "Press Militar", category: "Hombros", intensity: "Media", time: "10 min" },
  { name: "Curl de Bíceps", category: "Brazos", intensity: "Baja", time: "10 min" },
  { name: "Extensión de Tríceps", category: "Brazos", intensity: "Baja", time: "10 min" },
  { name: "Peso Muerto", category: "Espalda", intensity: "Alta", time: "10 min" },
  { name: "Prensa de Piernas", category: "Piernas", intensity: "Media", time: "10 min" },
  { name: "Cinta de Correr", category: "Cardio", intensity: "Media", time: "10 min" },
  { name: "Bicicleta Estática", category: "Cardio", intensity: "Baja", time: "10 min" },
]

const recommendedPlans = [
  {
    name: "Fuerza Total",
    description: "Plan completo para desarrollo muscular",
    duration: "60 min",
    exercises: 8,
    intensity: "Alta",
    machines: [
      "Press de Banca",
      "Sentadilla",
      "Peso Muerto",
      "Press Militar",
      "Remo con Barra",
      "Curl de Bíceps",
      "Extensión de Tríceps",
      "Prensa de Piernas",
    ],
  },
  {
    name: "Cardio Intenso",
    description: "Quema calorías y mejora resistencia",
    duration: "45 min",
    exercises: 5,
    intensity: "Alta",
    machines: ["Cinta de Correr", "Bicicleta Estática", "Sentadilla", "Prensa de Piernas", "Remo con Barra"],
  },
  {
    name: "Principiante",
    description: "Ideal para comenzar tu rutina",
    duration: "30 min",
    exercises: 6,
    intensity: "Baja",
    machines: [
      "Bicicleta Estática",
      "Press de Banca",
      "Curl de Bíceps",
      "Extensión de Tríceps",
      "Prensa de Piernas",
      "Remo con Barra",
    ],
  },
  {
    name: "Tren Superior",
    description: "Enfocado en pecho, espalda y brazos",
    duration: "50 min",
    exercises: 7,
    intensity: "Media",
    machines: [
      "Press de Banca",
      "Press Militar",
      "Remo con Barra",
      "Curl de Bíceps",
      "Extensión de Tríceps",
      "Peso Muerto",
      "Press Militar",
    ],
  },
]

export default function EntrenamientosPage() {
  const [viewingPlan, setViewingPlan] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Dumbbell className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Crear Entrenamiento</h1>
          </div>
          <div className="w-10" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Planes Recomendados */}
        <Card className="p-6 bg-card border-border">
          <div className="flex items-center gap-2 mb-6">
            <Star className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Planes Recomendados</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendedPlans.map((plan, index) => (
              <div key={index} className="space-y-3">
                <div className="p-5 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors border border-border">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
                        <p className="text-sm text-muted-foreground">{plan.description}</p>
                      </div>
                      <Badge
                        variant={
                          plan.intensity === "Alta"
                            ? "destructive"
                            : plan.intensity === "Media"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {plan.intensity}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{plan.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Dumbbell className="h-4 w-4" />
                        <span>{plan.exercises} ejercicios</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        className="flex-1 bg-transparent"
                        variant="outline"
                        onClick={() => setViewingPlan(viewingPlan === index ? null : index)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        {viewingPlan === index ? "Ocultar" : "Visualizar"}
                      </Button>
                      <Button className="flex-1" variant="default">
                        Usar Este Plan
                      </Button>
                    </div>
                  </div>
                </div>

                {viewingPlan === index && (
                  <div className="p-4 rounded-lg bg-secondary/30 border border-border space-y-3">
                    <h4 className="font-semibold text-sm flex items-center gap-2">
                      <Dumbbell className="h-4 w-4 text-primary" />
                      Máquinas incluidas:
                    </h4>
                    <div className="grid gap-2">
                      {plan.machines.map((machineName, idx) => {
                        const machineDetails = machines.find((m) => m.name === machineName)
                        return (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-3 rounded bg-background/50 border border-border/50"
                          >
                            <div className="flex items-center gap-3">
                              <div className="h-2 w-2 rounded-full bg-primary" />
                              <span className="text-sm font-medium">{machineName}</span>
                            </div>
                            {machineDetails && (
                              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                <span>{machineDetails.time}</span>
                                <Badge variant="outline" className="text-xs">
                                  {machineDetails.intensity}
                                </Badge>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Máquinas Disponibles */}
        <Card className="p-6 bg-card border-border">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Máquinas Disponibles</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {machines.map((machine, index) => (
              <div
                key={index}
                className="p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors border border-border"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-base mb-1">{machine.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {machine.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{machine.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Zap className="h-4 w-4" />
                      <span>{machine.intensity}</span>
                    </div>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <Button variant="default" size="lg">
              <Plus className="h-5 w-5 mr-2" />
              Crear Plan Personalizado
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
