"use client"

import { Card } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

const data = [
  { day: "Lun", calories: 450 },
  { day: "Mar", calories: 380 },
  { day: "Mié", calories: 520 },
  { day: "Jue", calories: 410 },
  { day: "Vie", calories: 490 },
  { day: "Sáb", calories: 610 },
  { day: "Dom", calories: 340 },
]

export function WeeklyProgress() {
  return (
    <Card className="p-6 bg-card border-border">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Actividad Semanal</h2>
            <p className="text-sm text-muted-foreground">Calorías quemadas esta semana</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">3,200</p>
            <p className="text-sm text-primary">+18% desde la semana pasada</p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <XAxis
              dataKey="day"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
            />
            <Bar dataKey="calories" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
