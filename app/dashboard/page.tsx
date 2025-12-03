"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, FileText, Bell, LogOut, InfoIcon } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [appointments, setAppointments] = useState<any[]>([])
  const [records, setRecords] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    if (!savedUser) {
      router.push("/login")
      return
    }

    const userData = JSON.parse(savedUser)
    setUser(userData)
    fetchData(userData.id)
  }, [router])

  const fetchData = async (userId: string) => {
    try {
      const [aptRes, recRes] = await Promise.all([
        fetch(`/api/appointments?patientId=${userId}`),
        fetch(`/api/medical-records?patientId=${userId}`),
      ])

      if (aptRes.ok) setAppointments(await aptRes.json())
      if (recRes.ok) setRecords(await recRes.json())
    } catch (error) {
      console.error("Failed to fetch data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    router.push("/")
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-primary">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome, {user.firstName}</p>
          </div>
          <div className="flex gap-2">
            <Link href="/about">
              <Button variant="outline" size="sm">
                <InfoIcon className="w-4 h-4 mr-2" /> About
              </Button>
            </Link>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Upcoming</p>
                <p className="text-3xl font-bold">{appointments.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-primary opacity-20" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Medical Records</p>
                <p className="text-3xl font-bold">{records.length}</p>
              </div>
              <FileText className="w-8 h-8 text-secondary opacity-20" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Notifications</p>
                <p className="text-3xl font-bold">3</p>
              </div>
              <Bell className="w-8 h-8 text-primary opacity-20" />
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="appointments" className="space-y-6">
          <TabsList>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="records">Medical Records</TabsTrigger>
          </TabsList>

          <TabsContent value="appointments" className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Your Appointments</h2>
              <Link href="/appointments/schedule">
                <Button>Schedule New</Button>
              </Link>
            </div>

            {appointments.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No appointments scheduled</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {appointments.map((apt) => (
                  <Card key={apt.id} className="p-4 border-l-4 border-l-primary">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">{apt.doctorName}</h3>
                        <p className="text-sm text-muted-foreground">{apt.specialty}</p>
                        <p className="text-sm mt-2">
                          {new Date(apt.date).toLocaleDateString()} at {apt.time}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-medium">
                        {apt.status}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="records" className="space-y-4">
            <h2 className="text-xl font-semibold">Medical Records</h2>

            {records.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No medical records available</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {records.map((record) => (
                  <Card key={record.id} className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold capitalize">{record.type}</h3>
                        <p className="text-sm text-muted-foreground">{record.description}</p>
                        <p className="text-xs mt-2">
                          By {record.doctor} • {new Date(record.date).toLocaleDateString()}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
