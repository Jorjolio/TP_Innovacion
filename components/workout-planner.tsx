"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Dumbbell, Timer, Calendar, Shuffle, ArrowLeftRight } from "lucide-react"

type WorkoutType = "strength" | "cardio" | "flexibility" | "hiit"
type Intensity = "low" | "medium" | "high"

interface Machine {
  id: string
  name: string
  suggestedTime: number
  intensity: Intensity
  restTime: number
  available: boolean
}

const workoutPrograms: Record<WorkoutType, Machine[]> = {
  strength: [
    { id: "1", name: "Press de Banca", suggestedTime: 10, intensity: "high", restTime: 120, available: true },
    { id: "2", name: "Rack de Sentadillas", suggestedTime: 10, intensity: "high", restTime: 120, available: true },
    { id: "3", name: "Jalón al Pecho", suggestedTime: 10, intensity: "medium", restTime: 120, available: false },
    { id: "4", name: "Prensa de Piernas", suggestedTime: 10, intensity: "high", restTime: 120, available: true },
    { id: "5", name: "Máquina de Poleas", suggestedTime: 10, intensity: "medium", restTime: 90, available: true },
  ],
  cardio: [
    { id: "6", name: "Cinta de Correr", suggestedTime: 10, intensity: "medium", restTime: 60, available: true },
    { id: "7", name: "Elíptica", suggestedTime: 10, intensity: "low", restTime: 60, available: true },
    { id: "8", name: "Máquina de Remo", suggestedTime: 10, intensity: "high", restTime: 120, available: false },
    { id: "9", name: "Bicicleta Estática", suggestedTime: 10, intensity: "low", restTime: 60, available: true },
  ],
  flexibility: [
    { id: "10", name: "Área de Yoga", suggestedTime: 10, intensity: "low", restTime: 30, available: true },
    { id: "11", name: "Estación de Estiramientos", suggestedTime: 10, intensity: "low", restTime: 30, available: true },
    { id: "12", name: "Área de Rodillo de Espuma", suggestedTime: 10, intensity: "low", restTime: 30, available: true },
  ],
  hiit: [
    { id: "13", name: "Cuerdas de Batalla", suggestedTime: 8, intensity: "high", restTime: 90, available: true },
    { id: "14", name: "Plataforma de Salto", suggestedTime: 10, intensity: "high", restTime: 120, available: true },
    { id: "15", name: "Bicicleta de Asalto", suggestedTime: 10, intensity: "high", restTime: 90, available: false },
    { id: "16", name: "Área de Kettlebells", suggestedTime: 10, intensity: "high", restTime: 120, available: true },
  ],
}

const intensityColors: Record<Intensity, string> = {
  low: "bg-green-500/20 text-green-400 border-green-500/30",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
}

const intensityLabels: Record<Intensity, string> = {
  low: "BAJA",
  medium: "MEDIA",
  high: "ALTA",
}

export function WorkoutPlanner() {
  const [selectedWorkout, setSelectedWorkout] = useState<WorkoutType>("strength")
  const [reservedMachines, setReservedMachines] = useState<Set<string>>(new Set())

  const toggleReservation = (machineId: string) => {
    setReservedMachines((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(machineId)) {
        newSet.delete(machineId)
      } else {
        newSet.add(machineId)
      }
      return newSet
    })
  }

  const suggestSimilarMachine = (machineId: string) => {
    const currentMachine = workoutPrograms[selectedWorkout].find((m) => m.id === machineId)
    if (!currentMachine) return

    const similarMachines = workoutPrograms[selectedWorkout].filter(
      (m) => m.id !== machineId && m.intensity === currentMachine.intensity && m.available,
    )

    if (similarMachines.length > 0) {
      const randomMachine = similarMachines[Math.floor(Math.random() * similarMachines.length)]
      alert(
        `Máquina similar sugerida: ${randomMachine.name}\nTiempo sugerido: ${randomMachine.suggestedTime} min\nDescanso: ${randomMachine.restTime}s`,
      )
    } else {
      alert("No hay máquinas similares disponibles en este momento")
    }
  }

  const machines = workoutPrograms[selectedWorkout]
  const totalTime = machines.filter((m) => reservedMachines.has(m.id)).reduce((acc, m) => acc + m.suggestedTime, 0)

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Plan de Entrenamiento de Hoy</h2>
        <p className="text-muted-foreground">Selecciona tu tipo de entrenamiento y reserva máquinas</p>
      </div>

      {/* Workout Type Selection */}
      <div className="flex flex-wrap gap-3">
        <Button
          variant={selectedWorkout === "strength" ? "default" : "outline"}
          onClick={() => setSelectedWorkout("strength")}
          className="flex items-center gap-2"
        >
          <Dumbbell className="h-4 w-4" />
          Entrenamiento de Fuerza
        </Button>
        <Button
          variant={selectedWorkout === "cardio" ? "default" : "outline"}
          onClick={() => setSelectedWorkout("cardio")}
          className="flex items-center gap-2"
        >
          <Timer className="h-4 w-4" />
          Cardio
        </Button>
        <Button
          variant={selectedWorkout === "flexibility" ? "default" : "outline"}
          onClick={() => setSelectedWorkout("flexibility")}
          className="flex items-center gap-2"
        >
          <Calendar className="h-4 w-4" />
          Flexibilidad
        </Button>
        <Button
          variant={selectedWorkout === "hiit" ? "default" : "outline"}
          onClick={() => setSelectedWorkout("hiit")}
          className="flex items-center gap-2"
        >
          <Clock className="h-4 w-4" />
          HIIT
        </Button>
        <Button
          variant="outline"
          onClick={() => alert("Función de intercambio de horario próximamente")}
          className="flex items-center gap-2 ml-auto"
        >
          <ArrowLeftRight className="h-4 w-4" />
          Intercambiar Horario
        </Button>
      </div>

      {/* Summary Card */}
      {reservedMachines.size > 0 && (
        <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-orange-600/5 border-orange-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Tiempo Total de Entrenamiento</p>
              <p className="text-3xl font-bold text-orange-400">{totalTime} min</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Máquinas Reservadas</p>
              <p className="text-3xl font-bold">{reservedMachines.size}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Machine List */}
      <div className="grid gap-4 md:grid-cols-2">
        {machines.map((machine) => {
          const isReserved = reservedMachines.has(machine.id)
          return (
            <Card
              key={machine.id}
              className={`p-6 transition-all ${
                isReserved ? "bg-orange-500/10 border-orange-500/30" : "hover:border-muted-foreground/30"
              } ${!machine.available ? "opacity-50" : ""}`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-lg">{machine.name}</h3>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={intensityColors[machine.intensity]}>
                        {intensityLabels[machine.intensity]}
                      </Badge>
                      {!machine.available && (
                        <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/30">
                          En Uso
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>Tiempo Sugerido</span>
                    </div>
                    <p className="font-semibold text-lg">{machine.suggestedTime} min</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Timer className="h-4 w-4" />
                      <span>Descanso Entre Series</span>
                    </div>
                    <p className="font-semibold text-lg">{machine.restTime}s</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    onClick={() => toggleReservation(machine.id)}
                    disabled={!machine.available}
                    className="w-full"
                    variant={isReserved ? "default" : "outline"}
                  >
                    {isReserved ? "Reservada" : machine.available ? "Reservar Máquina" : "No Disponible"}
                  </Button>
                  <Button onClick={() => suggestSimilarMachine(machine.id)} variant="outline" className="w-full">
                    <Shuffle className="h-4 w-4 mr-2" />
                    Sugerir Máquina Similar
                  </Button>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
