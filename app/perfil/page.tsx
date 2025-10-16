import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Mail, Phone, Calendar, MapPin, Ruler, Weight, Target, Edit } from "lucide-react"

export default function PerfilPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Profile Header */}
          <Card className="p-8 bg-card border-border">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-32 h-32 rounded-full bg-foreground flex items-center justify-center">
                <User className="h-16 w-16 text-background" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">Juan Gutiérrez</h1>
                <p className="text-muted-foreground mb-4">Miembro desde Enero 2024</p>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Edit className="h-4 w-4" />
                  Editar Perfil
                </Button>
              </div>
            </div>
          </Card>

          {/* Personal Information */}
          <Card className="p-6 bg-card border-border">
            <h2 className="text-xl font-bold mb-6">Información Personal</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Edad</p>
                  <p className="font-semibold">21 años</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-semibold">juan.gutierrez@email.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Teléfono</p>
                  <p className="font-semibold">+54 11 1234-5678</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ubicación</p>
                  <p className="font-semibold">Buenos Aires, Argentina</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Physical Stats */}
          <Card className="p-6 bg-card border-border">
            <h2 className="text-xl font-bold mb-6">Estadísticas Físicas</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Ruler className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Altura</p>
                  <p className="font-semibold">175 cm</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Weight className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Peso Actual</p>
                  <p className="font-semibold">72 kg</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Peso Objetivo</p>
                  <p className="font-semibold">75 kg</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Activity Summary */}
          <Card className="p-6 bg-card border-border">
            <h2 className="text-xl font-bold mb-6">Resumen de Actividad</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-lg bg-primary/5">
                <p className="text-3xl font-bold text-primary mb-1">156</p>
                <p className="text-sm text-muted-foreground">Entrenamientos Totales</p>
              </div>

              <div className="text-center p-4 rounded-lg bg-primary/5">
                <p className="text-3xl font-bold text-primary mb-1">89</p>
                <p className="text-sm text-muted-foreground">Días Activos</p>
              </div>

              <div className="text-center p-4 rounded-lg bg-primary/5">
                <p className="text-3xl font-bold text-primary mb-1">234</p>
                <p className="text-sm text-muted-foreground">Horas de Ejercicio</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
