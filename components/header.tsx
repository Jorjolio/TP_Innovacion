"use client"

import { Dumbbell, Menu, User, Home, Award, Target, TrendingUp, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useState } from "react"
import Link from "next/link"

export function Header() {
  const [open, setOpen] = useState(false)

  const menuItems = [
    { icon: Home, label: "INICIO", href: "/" },
    { icon: Dumbbell, label: "ENTRENAMIENTO", href: "/entrenamientos" },
    { icon: TrendingUp, label: "PROGRESO", href: "/progreso" },
    { icon: Target, label: "METAS", href: "/metas" },
    { icon: Award, label: "BENEFICIOS", href: "#" },
    { icon: User, label: "PERFIL", href: "/perfil" },
  ]

  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg">
            <Dumbbell className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">FITTRACK</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            Panel
          </Link>
          <Link
            href="/entrenamientos"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Entrenamientos
          </Link>
          <Link
            href="/progreso"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Progreso
          </Link>
          <Link
            href="/metas"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Metas
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] p-0">
              <div className="flex flex-col h-full">
                {/* User Profile Section */}
                <div className="p-6 border-b border-border">
                  <Button variant="ghost" size="icon" className="absolute left-4 top-4" onClick={() => setOpen(false)}>
                    <X className="h-5 w-5" />
                  </Button>
                  <div className="flex flex-col items-center gap-3 mt-8">
                    <div className="w-16 h-16 rounded-full bg-foreground flex items-center justify-center">
                      <User className="h-8 w-8 text-background" />
                    </div>
                    <div className="text-center">
                      <h3 className="font-semibold text-lg">NOMBRE</h3>
                      <p className="text-sm text-muted-foreground">EDAD</p>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <nav className="flex-1 py-6">
                  {menuItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-4 px-6 py-4 hover:bg-accent transition-colors"
                        onClick={() => setOpen(false)}
                      >
                        <Icon className="h-6 w-6" />
                        <span className="font-semibold text-base tracking-wide">{item.label}</span>
                      </Link>
                    )
                  })}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
