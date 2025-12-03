"use client"

import { AdminHeader } from "@/components/admin-header"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User } from "lucide-react"

const mockAppointments = [
  {
    id: "apt-1",
    patientName: "John Doe",
    doctorName: "Dr. Sarah Johnson",
    date: "2025-01-20",
    time: "10:00 AM",
    specialty: "Cardiology",
    status: "confirmed",
  },
  {
    id: "apt-2",
    patientName: "Jane Smith",
    doctorName: "Dr. Michael Chen",
    date: "2025-01-21",
    time: "2:00 PM",
    specialty: "Neurology",
    status: "confirmed",
  },
  {
    id: "apt-3",
    patientName: "Robert Johnson",
    doctorName: "Dr. Emily Rodriguez",
    date: "2025-01-22",
    time: "11:30 AM",
    specialty: "General Practice",
    status: "pending",
  },
]

export default function AppointmentsPage() {
  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader />

        <main className="flex-1 overflow-auto bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <div className="mb-8 flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold mb-2">Appointments</h2>
                <p className="text-muted-foreground">View and manage all appointments</p>
              </div>
              <Button>+ Schedule Appointment</Button>
            </div>

            {/* Appointments List */}
            <div className="space-y-4">
              {mockAppointments.map((appointment) => (
                <Card key={appointment.id} className="p-6 border-l-4 border-l-primary">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{appointment.patientName}</h3>
                      <p className="text-sm text-primary font-medium">{appointment.specialty}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        appointment.status === "confirmed"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Doctor</p>
                        <p className="font-medium">{appointment.doctorName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Date</p>
                        <p className="font-medium">{new Date(appointment.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Time</p>
                        <p className="font-medium">{appointment.time}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="text-destructive bg-transparent">
                      Cancel
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
