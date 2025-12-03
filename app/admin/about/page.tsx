"use client"

import { Card } from "@/components/ui/card"
import { AdminHeader } from "@/components/admin-header"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Users, Clock, Shield } from "lucide-react"

export default function AdminAboutPage() {
  return (
    <div className="flex min-h-screen bg-muted/30">
      <AdminSidebar />

      <div className="flex-1">
        <AdminHeader title="System Information" subtitle="HealthCare Hub Details" />

        <main className="container mx-auto px-4 py-8">
          {/* System Overview */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">System Overview</h2>
            <Card className="p-8 bg-primary/5 border-primary/20">
              <p className="text-foreground leading-relaxed mb-4">
                HealthCare Hub is a comprehensive digital health management platform designed to streamline healthcare
                delivery across multiple stakeholders. The system provides integrated solutions for patients, healthcare
                providers, and administrators to manage appointments, medical records, and health-related operations
                efficiently.
              </p>
            </Card>
          </section>

          {/* Key Statistics */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">System Capabilities</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Users className="w-8 h-8" />,
                  title: "Multi-User Support",
                  desc: "Support for patients, doctors, and administrators with role-based interfaces",
                },
                {
                  icon: <Shield className="w-8 h-8" />,
                  title: "Secure Infrastructure",
                  desc: "Industry-standard encryption and security protocols for data protection",
                },
                {
                  icon: <Clock className="w-8 h-8" />,
                  title: "24/7 Availability",
                  desc: "Always-on platform for scheduling and accessing health information",
                },
              ].map((stat, i) => (
                <Card key={i} className="p-6">
                  <div className="text-primary mb-4">{stat.icon}</div>
                  <h3 className="font-semibold mb-2">{stat.title}</h3>
                  <p className="text-sm text-muted-foreground">{stat.desc}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Core Features</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Appointment Scheduling & Management",
                "Electronic Medical Records (EMR)",
                "Doctor & Specialist Directory",
                "Real-Time Notifications",
                "Patient Demographics Management",
                "Admin Dashboard & Analytics",
                "Comprehensive Reporting",
                "Multi-Department Support",
              ].map((feature, i) => (
                <Card key={i} className="p-4 border-l-4 border-l-primary">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <p className="font-medium">{feature}</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* User Roles */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">User Roles & Permissions</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  role: "Patient",
                  permissions: [
                    "Schedule appointments",
                    "View medical records",
                    "Receive notifications",
                    "Update personal info",
                    "Track health history",
                  ],
                },
                {
                  role: "Healthcare Provider",
                  permissions: [
                    "View patient records",
                    "Update diagnoses",
                    "Manage schedules",
                    "Add prescriptions",
                    "Access analytics",
                  ],
                },
                {
                  role: "Administrator",
                  permissions: [
                    "Manage all users",
                    "View system reports",
                    "Configure settings",
                    "Monitor operations",
                    "Generate analytics",
                  ],
                },
              ].map((user, i) => (
                <Card key={i} className="p-6">
                  <h3 className="font-semibold text-primary mb-4 text-lg">{user.role}</h3>
                  <ul className="space-y-2">
                    {user.permissions.map((perm, j) => (
                      <li key={j} className="text-sm text-muted-foreground">
                        ✓ {perm}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </section>

          {/* Technical Stack */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Technical Foundation</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  category: "Frontend Technology",
                  items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Modern UI Components"],
                },
                {
                  category: "Backend Technology",
                  items: ["Next.js API Routes", "RESTful Services", "Session Management", "Data Validation"],
                },
                {
                  category: "Security",
                  items: [
                    "User Authentication",
                    "Encrypted Transmission",
                    "Role-Based Access Control",
                    "Secure Token Management",
                  ],
                },
                {
                  category: "Data Management",
                  items: ["Structured Data Storage", "Record Management", "Backup Systems", "Data Integrity"],
                },
              ].map((tech, i) => (
                <Card key={i} className="p-6">
                  <h3 className="font-semibold mb-4 text-primary">{tech.category}</h3>
                  <ul className="space-y-2">
                    {tech.items.map((item, j) => (
                      <li key={j} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
