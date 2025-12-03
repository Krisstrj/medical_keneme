"use client"

import { useEffect, useState } from "react"
import { AdminHeader } from "@/components/admin-header"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Calendar, TrendingUp, AlertCircle } from "lucide-react"

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/admin/stats")
        if (response.ok) {
          setStats(await response.json())
        }
      } catch (error) {
        console.error("Failed to fetch stats:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader />

        <main className="flex-1 overflow-auto bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Dashboard Overview</h2>
              <p className="text-muted-foreground">Monitor system performance and key metrics</p>
            </div>

            {/* Main Stats Grid */}
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-8">
              <Card className="p-6 border-l-4 border-l-primary">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Patients</p>
                    <p className="text-3xl font-bold">{stats?.totalPatients.toLocaleString()}</p>
                    <p className="text-xs text-green-600 mt-2">+{stats?.newPatientsThisMonth} new this month</p>
                  </div>
                  <Users className="w-8 h-8 text-primary opacity-20" />
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-l-secondary">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Appointments</p>
                    <p className="text-3xl font-bold">{stats?.appointmentsThisMonth}</p>
                    <p className="text-xs text-green-600 mt-2">This month</p>
                  </div>
                  <Calendar className="w-8 h-8 text-secondary opacity-20" />
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-l-accent">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                    <p className="text-3xl font-bold">${(stats?.totalRevenue / 1000).toFixed(1)}K</p>
                    <p className="text-xs text-yellow-600 mt-2">${stats?.pendingPayments.toLocaleString()} pending</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-accent opacity-20" />
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-l-primary">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Satisfaction Rate</p>
                    <p className="text-3xl font-bold">{stats?.averageRating}★</p>
                    <p className="text-xs text-green-600 mt-2">Based on reviews</p>
                  </div>
                  <AlertCircle className="w-8 h-8 text-primary opacity-20" />
                </div>
              </Card>
            </div>

            {/* Secondary Stats */}
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    Schedule New Appointment
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    Add New Patient
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    Process Payment
                  </Button>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">System Health</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Server Status</span>
                    <span className="text-green-600 font-medium">Operational</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Database</span>
                    <span className="text-green-600 font-medium">Healthy</span>
                  </div>
                  <div className="flex justify-between">
                    <span>API Response</span>
                    <span className="text-green-600 font-medium">Normal</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Key Metrics</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Appointments Fulfilled</span>
                    <span className="font-medium">
                      {stats?.appointmentsFulfilled}/{stats?.appointmentsThisMonth}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Patient Retention</span>
                    <span className="font-medium">94%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg. Rating</span>
                    <span className="font-medium">{stats?.averageRating}★</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
