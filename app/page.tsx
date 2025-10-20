import Link from "next/link"
import { Scissors } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <Scissors className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">Inspire</h1>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          <Link href="/reportes">
            <Card className="cursor-pointer transition-all hover:shadow-lg hover:border-accent">
              <CardHeader>
                <CardTitle className="text-2xl">Reportes</CardTitle>
                <CardDescription>Visualiza ingresos y gastos con filtros por fecha</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Accede a reportes detallados, filtra por rangos de fecha y visualiza métricas clave del negocio.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/gestion">
            <Card className="cursor-pointer transition-all hover:shadow-lg hover:border-accent">
              <CardHeader>
                <CardTitle className="text-2xl">Gestión</CardTitle>
                <CardDescription>Registra ingresos y gastos administrativos</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Carga y administra los ingresos diarios y gastos administrativos del negocio.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
