"use client"

import type React from "react"

import { useMemo, useState } from "react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Plus, TrendingUp, TrendingDown, DollarSign, Scissors } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { toast } from "sonner"

export default function GestionPage() {
  const [open, setOpen] = useState(false)
  const [tipo, setTipo] = useState<"ingreso" | "gasto">("ingreso")
  const [monto, setMonto] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [metodoPago, setMetodoPago] = useState<"efectivo" | "qr" | "transferencia">("efectivo")

  // Totales del día (calculados a partir de las transacciones)

  // Transacciones del día
  type MetodoPago = "efectivo" | "qr" | "transferencia"
  type Transaccion = {
    id: number
    tipo: "ingreso" | "gasto"
    monto: number
    descripcion: string
    hora: string
    metodoPago?: MetodoPago
  }

  const [transacciones, setTransacciones] = useState<Transaccion[]>([
    {
      id: 1,
      tipo: "ingreso",
      monto: 60000,
      descripcion: "Corte + Barba",
      hora: "09:30",
      metodoPago: "efectivo",
    },
    { id: 2, tipo: "ingreso", monto: 800, descripcion: "Corte", hora: "10:15", metodoPago: "qr" },
    { id: 3, tipo: "gasto", monto: 300, descripcion: "Productos de limpieza", hora: "11:00" },
    { id: 4, tipo: "ingreso", monto: 1200, descripcion: "Corte + Afeitado", hora: "12:30", metodoPago: "transferencia" },
    { id: 5, tipo: "gasto", monto: 500, descripcion: "Productos de limpieza", hora: "14:00" },
    { id: 6, tipo: "ingreso", monto: 1700, descripcion: "Corte", hora: "15:45", metodoPago: "efectivo" },
  ])

  // Totales del día (calculados a partir de las transacciones)
  const ingresosDia = useMemo(
    () => transacciones.filter((t) => t.tipo === "ingreso").reduce((acc, t) => acc + t.monto, 0),
    [transacciones],
  )
  const gastosDia = useMemo(
    () => transacciones.filter((t) => t.tipo === "gasto").reduce((acc, t) => acc + t.monto, 0),
    [transacciones],
  )
  const balanceDia = useMemo(() => ingresosDia - gastosDia, [ingresosDia, gastosDia])

  const formatCurrency = (amount: number) => {
    return `₲ ${amount.toLocaleString("es-PY")}`
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const nuevaTransaccion: Transaccion = {
      id: transacciones.length + 1,
      tipo,
      monto: Number.parseFloat(monto),
      descripcion,
      hora: format(new Date(), "HH:mm"),
      metodoPago: tipo === "ingreso" ? metodoPago : undefined,
    }

    setTransacciones([nuevaTransaccion, ...transacciones])
    setMonto("")
    setDescripcion("")
    setMetodoPago("efectivo")
    setOpen(false)

    // Mostrar toast
    const metodoLabel =
      nuevaTransaccion.tipo === "ingreso"
        ? nuevaTransaccion.metodoPago === "qr"
          ? "QR"
          : nuevaTransaccion?.metodoPago?.charAt(0).toUpperCase() + (nuevaTransaccion?.metodoPago?.slice(1) ?? "")
        : undefined

    const mensaje = `${formatCurrency(nuevaTransaccion.monto)}${metodoLabel ? ` • ${metodoLabel}` : ""}`

    if (nuevaTransaccion.tipo === "ingreso") {
      toast.success("Ingreso registrado", {
        description: mensaje,
      })
    } else {
      toast.error("Gasto registrado", {
        description: mensaje,
      })
    }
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
            <Link href="/reportes">
              <Button variant="outline">Ver Reportes</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Gestión Diaria</h1>
            <p className="text-muted-foreground">{format(new Date(), "EEEE, d 'de' MMMM 'de' yyyy", { locale: es })}</p>
          </div>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="gap-2">
                <Plus className="h-5 w-5" />
                Nueva Transacción
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Registrar Transacción</DialogTitle>
                <DialogDescription>Agrega un nuevo ingreso o gasto administrativo</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="tipo">Tipo</Label>
                  <Select value={tipo} onValueChange={(value: "ingreso" | "gasto") => setTipo(value)}>
                    <SelectTrigger id="tipo">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ingreso">Ingreso</SelectItem>
                      <SelectItem value="gasto">Gasto Administrativo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {tipo === "ingreso" && (
                  <div className="space-y-2">
                    <Label htmlFor="metodoPago">Método de pago</Label>
                    <Select
                      value={metodoPago}
                      onValueChange={(value: MetodoPago) => setMetodoPago(value)}
                    >
                      <SelectTrigger id="metodoPago">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="efectivo">Efectivo</SelectItem>
                        <SelectItem value="qr">QR</SelectItem>
                        <SelectItem value="transferencia">Transferencia</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="monto">Monto (₲)</Label>
                  <Input
                    id="monto"
                    type="number"
                    placeholder="0"
                    value={monto}
                    onChange={(e) => setMonto(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descripcion">Descripción</Label>
                  <Textarea
                    id="descripcion"
                    placeholder="Describe la transacción..."
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  Registrar
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Cards de métricas del día */}
        <div className="grid gap-6 md:grid-cols-3 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ingresos del Día</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-numeric">{formatCurrency(ingresosDia)}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {transacciones.filter((t) => t.tipo === "ingreso").length} transacciones
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Gastos del Día</CardTitle>
              <TrendingDown className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-numeric">{formatCurrency(gastosDia)}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {transacciones.filter((t) => t.tipo === "gasto").length} transacciones
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Balance del Día</CardTitle>
              <DollarSign className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-numeric text-accent">{formatCurrency(balanceDia)}</div>
              <p className="text-xs text-muted-foreground mt-1">Total neto</p>
            </CardContent>
          </Card>
        </div>

        {/* Lista de transacciones */}
        <Card>
          <CardHeader>
            <CardTitle>Transacciones de Hoy</CardTitle>
            <CardDescription>Registro completo de ingresos y gastos del día</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transacciones.map((transaccion) => (
                <div
                  key={transaccion.id}
                  className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        transaccion.tipo === "ingreso"
                          ? "bg-accent/10 text-accent"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {transaccion.tipo === "ingreso" ? (
                        <TrendingUp className="h-5 w-5" />
                      ) : (
                        <TrendingDown className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{transaccion.descripcion}</p>
                      <p className="text-sm text-muted-foreground">
                        {transaccion.hora}
                        {transaccion.tipo === "ingreso" && transaccion.metodoPago
                          ? ` • ${
                              transaccion.metodoPago === "qr"
                                ? "QR"
                                : transaccion.metodoPago.charAt(0).toUpperCase() + transaccion.metodoPago.slice(1)
                            }`
                          : ""}
                      </p>
                    </div>
                  </div>
                  <div
                    className={`text-lg font-bold font-numeric ${
                      transaccion.tipo === "ingreso" ? "text-accent" : "text-destructive"
                    }`}
                  >
                    {transaccion.tipo === "ingreso" ? "+" : "-"}
                    {formatCurrency(transaccion.monto)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
