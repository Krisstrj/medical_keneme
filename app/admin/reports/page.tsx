"use client"

import { useEffect, useState } from "react"
import { AdminHeader } from "@/components/admin-header"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function ReportsPage() {
  const [reports, setReports] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch("/api/admin/reports")
        if (response.ok) {
          setReports(await response.json())
        }
      } catch (error) {
        console.error("Failed to fetch reports:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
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
                <h2 className="text-3xl font-bold mb-2">Analytics & Reports</h2>
                <p className="text-muted-foreground">Performance insights and data analysis</p>
              </div>
              <Button>
                <Download className="w-4 h-4 mr-2" /> Export Report
              </Button>
            </div>

            {loading ? (
              <div className="text-center text-muted-foreground">Loading...</div>
            ) : (
              <div className="space-y-6">
                {/* Appointments by Specialty */}
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-4">Appointments by Specialty</h3>
                  <div className="space-y-3">
                    {reports?.appointmentsBySpecialty.map((item: any, i: number) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium">{item.specialty}</p>
                          <div className="w-full bg-muted rounded-full h-2 mt-2">
                            <div
                              className="bg-primary rounded-full h-2"
                              style={{ width: `${(item.count / 500) * 100}%` }}
                            />
                          </div>
                        </div>
                        <span className="ml-4 font-bold text-lg">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Revenue Trend */}
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-4">Revenue Trend</h3>
                  <div className="space-y-3">
                    {reports?.revenueByMonth.map((item: any, i: number) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium">{item.month}</p>
                          <div className="w-full bg-muted rounded-full h-2 mt-2">
                            <div
                              className="bg-secondary rounded-full h-2"
                              style={{ width: `${(item.revenue / 50000) * 100}%` }}
                            />
                          </div>
                        </div>
                        <span className="ml-4 font-bold">${item.revenue.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Appointment Status */}
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-4">Appointment Status Distribution</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {reports?.appointmentStatus.map((item: any, i: number) => (
                      <div key={i} className="text-center p-4 bg-muted/50 rounded-lg">
                        <p className="text-3xl font-bold text-primary">{item.count}</p>
                        <p className="text-muted-foreground mt-2">{item.status}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Patient Satisfaction */}
                <Card className="p-6">
                  <h3 className="font-bold text-lg mb-4">Patient Satisfaction Ratings</h3>
                  <div className="space-y-3">
                    {reports?.patientSatisfaction.map((item: any, i: number) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium">{item.rating}</p>
                          <div className="w-full bg-muted rounded-full h-2 mt-2">
                            <div
                              className="bg-accent rounded-full h-2"
                              style={{ width: `${(item.count / 1500) * 100}%` }}
                            />
                          </div>
                        </div>
                        <span className="ml-4 font-bold">{item.count}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
