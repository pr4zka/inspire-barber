"use client"

import { useState } from "react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { CalendarIcon, TrendingUp, TrendingDown, DollarSign } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { Scissors } from "lucide-react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Datos de ejemplo
const mockData = [
  { date: "2025-01-15", ingresos: 4500, gastos: 800 },
  { date: "2025-01-16", ingresos: 5200, gastos: 600 },
  { date: "2025-01-17", ingresos: 4800, gastos: 900 },
  { date: "2025-01-18", ingresos: 6100, gastos: 700 },
  { date: "2025-01-19", ingresos: 5500, gastos: 850 },
  { date: "2025-01-20", ingresos: 7200, gastos: 1000 },
]

export default function ReportesPage() {
  const [dateFrom, setDateFrom] = useState<Date>()
  const [dateTo, setDateTo] = useState<Date>()

  // Calcular totales
  const totalIngresos = mockData.reduce((sum, item) => sum + item.ingresos, 0)
  const totalGastos = mockData.reduce((sum, item) => sum + item.gastos, 0)
  const balance = totalIngresos - totalGastos

  // Datos para el gráfico
  const chartData = mockData.map((item) => ({
    date: format(new Date(item.date), "dd/MM", { locale: es }),
    ingresos: item.ingresos,
    gastos: item.gastos,
  }))

  const formatCurrency = (amount: number) => {
    return `₲ ${amount.toLocaleString("es-PY")}`
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Scissors className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold">Inspire</span>
            </Link>
            <Link href="/gestion">
              <Button variant="outline">Ir a Gestión</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Reportes</h1>
          <p className="text-muted-foreground">Visualiza y analiza los ingresos y gastos de tu barbería</p>
        </div>

        {/* Filtros de fecha */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filtrar por fecha</CardTitle>
            <CardDescription>Selecciona un rango de fechas para filtrar los datos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="text-sm font-medium mb-2 block">Desde</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn("w-full justify-start text-left font-normal", !dateFrom && "text-muted-foreground")}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateFrom ? format(dateFrom, "PPP", { locale: es }) : "Seleccionar fecha"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex-1">
                <label className="text-sm font-medium mb-2 block">Hasta</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn("w-full justify-start text-left font-normal", !dateTo && "text-muted-foreground")}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateTo ? format(dateTo, "PPP", { locale: es }) : "Seleccionar fecha"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex items-end">
                <Button className="w-full sm:w-auto">Aplicar filtros</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cards de métricas */}
        <div className="grid gap-6 md:grid-cols-3 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Ingresos</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-numeric">{formatCurrency(totalIngresos)}</div>
              <p className="text-xs text-muted-foreground mt-1">Últimos 6 días</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Gastos</CardTitle>
              <TrendingDown className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-numeric">{formatCurrency(totalGastos)}</div>
              <p className="text-xs text-muted-foreground mt-1">Últimos 6 días</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Balance Total</CardTitle>
              <DollarSign className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className={cn("text-2xl font-bold font-numeric", balance >= 0 ? "text-accent" : "text-destructive")}>
                {formatCurrency(balance)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Ingresos - Gastos</p>
            </CardContent>
          </Card>
        </div>

        {/* Gráfico */}
        <Card>
          <CardHeader>
            <CardTitle>Evolución de Ingresos y Gastos</CardTitle>
            <CardDescription>Comparativa diaria de ingresos vs gastos</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                ingresos: {
                  label: "Ingresos",
                  color: "hsl(var(--chart-1))",
                },
                gastos: {
                  label: "Gastos",
                  color: "hsl(var(--destructive))",
                },
              }}
              className="h-[400px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="date" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="ingresos"
                    stroke="var(--color-ingresos)"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                  <Line type="monotone" dataKey="gastos" stroke="var(--color-gastos)" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
