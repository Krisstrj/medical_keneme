"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

const doctors = [
  { id: "doc-1", name: "Dr. Sarah Johnson", specialty: "Cardiology" },
  { id: "doc-2", name: "Dr. Michael Chen", specialty: "Neurology" },
  { id: "doc-3", name: "Dr. Emily Rodriguez", specialty: "General Practice" },
]

export default function ScheduleAppointmentPage() {
  const router = useRouter()
  const [selectedDoctor, setSelectedDoctor] = useState<string>("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("10:00")
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDoctor || !date) return

    setLoading(true)
    try {
      const doctor = doctors.find((d) => d.id === selectedDoctor)
      const user = JSON.parse(localStorage.getItem("user") || "{}")

      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: user.id,
          doctorId: selectedDoctor,
          doctorName: doctor?.name,
          specialty: doctor?.specialty,
          date,
          time,
          notes,
        }),
      })

      if (!response.ok) throw new Error("Failed to schedule")

      router.push("/dashboard")
    } catch (error) {
      alert("Error scheduling appointment")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-primary hover:underline">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-6">Schedule Appointment</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label className="text-base font-semibold mb-4 block">Select Doctor</Label>
              <div className="space-y-3">
                {doctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className={`p-4 border rounded-lg cursor-pointer transition ${
                      selectedDoctor === doctor.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedDoctor(doctor.id)}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        type="radio"
                        checked={selectedDoctor === doctor.id}
                        onChange={() => setSelectedDoctor(doctor.id)}
                        className="w-4 h-4"
                      />
                      <div>
                        <p className="font-semibold">{doctor.name}</p>
                        <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="date">Preferred Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>

              <div>
                <Label htmlFor="time">Preferred Time</Label>
                <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Notes</Label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any notes or symptoms..."
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                rows={4}
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit" disabled={loading || !selectedDoctor || !date}>
                {loading ? "Scheduling..." : "Schedule Appointment"}
              </Button>
              <Link href="/dashboard">
                <Button variant="outline">Cancel</Button>
              </Link>
            </div>
          </form>
        </Card>
      </main>
    </div>
  )
}
