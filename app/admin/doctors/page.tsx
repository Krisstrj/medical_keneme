"use client"

import { useEffect, useState } from "react"
import { AdminHeader } from "@/components/admin-header"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit2, Eye, Trash2 } from "lucide-react"

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch("/api/admin/doctors")
        if (response.ok) {
          setDoctors(await response.json())
        }
      } catch (error) {
        console.error("Failed to fetch doctors:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchDoctors()
  }, [])

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader />

        <main className="flex-1 overflow-auto bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <div className="mb-8 flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold mb-2">Doctors Management</h2>
                <p className="text-muted-foreground">Total: {doctors.length} doctors</p>
              </div>
              <Button>+ Add Doctor</Button>
            </div>

            {/* Doctors Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
              {loading ? (
                <div className="text-center text-muted-foreground">Loading...</div>
              ) : (
                doctors.map((doctor) => (
                  <Card key={doctor.id} className="p-6">
                    <div className="mb-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold mb-3">
                        {doctor.name
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </div>
                      <h3 className="font-bold text-lg">{doctor.name}</h3>
                      <p className="text-sm text-primary font-medium">{doctor.specialty}</p>
                    </div>

                    <div className="space-y-2 mb-4 text-sm">
                      <p className="text-muted-foreground">{doctor.email}</p>
                      <p className="text-muted-foreground">{doctor.phone}</p>
                      <div className="flex justify-between pt-2 border-t border-border">
                        <span className="text-muted-foreground">This Month:</span>
                        <span className="font-semibold">{doctor.appointmentsThisMonth} appointments</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Patients:</span>
                        <span className="font-semibold">{doctor.patientsManaged}</span>
                      </div>
                    </div>

                    <div className="flex justify-between pt-4 border-t border-border">
                      <Button variant="ghost" size="sm" className="flex-1 mr-2">
                        <Eye className="w-4 h-4 mr-1" /> View
                      </Button>
                      <Button variant="ghost" size="sm" className="flex-1 mr-2">
                        <Edit2 className="w-4 h-4 mr-1" /> Edit
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
