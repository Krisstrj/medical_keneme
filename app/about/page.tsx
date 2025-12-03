"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Shield, Users, Zap, Award, Bell } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-primary">HealthCare Hub</span>
          </div>
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="max-w-4xl mx-auto mb-16">
          <h1 className="text-5xl font-bold mb-6 text-balance">About HealthCare Hub</h1>
          <p className="text-xl text-muted-foreground text-balance leading-relaxed">
            HealthCare Hub is a comprehensive digital health management system designed to simplify healthcare delivery
            and patient care. We believe that healthcare should be accessible, transparent, and secure for everyone.
          </p>
        </section>

        {/* Mission Section */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <Card className="p-8 bg-primary/5 border-primary/20">
            <p className="text-lg text-foreground leading-relaxed">
              To revolutionize healthcare management by providing a unified platform that connects patients, healthcare
              providers, and administrators. We empower individuals to take control of their health journey while
              enabling healthcare professionals to deliver better care more efficiently.
            </p>
          </Card>
        </section>

        {/* Core Features Section */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8">Core Features & Capabilities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Secure Medical Records",
                desc: "Access and store your complete medical history in a secure, encrypted, and easily accessible format.",
              },
              {
                icon: <Bell className="w-6 h-6" />,
                title: "Real-Time Notifications",
                desc: "Receive instant reminders for appointments, medication schedules, and important health updates.",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Multi-User System",
                desc: "Supports patients, doctors, and administrators with role-based access and tailored interfaces.",
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Admin Dashboard",
                desc: "Comprehensive analytics and management tools for healthcare administrators and hospital staff.",
              },
              {
                icon: <Award className="w-6 h-6" />,
                title: "Doctor Directory",
                desc: "Browse detailed profiles of medical professionals with specialties and availability.",
              },
            ].map((feature, i) => (
              <Card key={i} className="p-6">
                <div className="text-primary mb-3">{feature.icon}</div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Key Benefits Section */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8">Key Benefits</h2>
          <div className="space-y-4">
            {[
              {
                title: "Improved Accessibility",
                desc: "Access your healthcare information anytime, anywhere with our secure platform.",
              },
              {
                title: "Enhanced Security",
                desc: "Your medical data is protected with industry-leading encryption and security protocols.",
              },
              {
                title: "Better Coordination",
                desc: "Healthcare providers can collaborate more effectively with access to comprehensive patient information.",
              },
              {
                title: "Reduced Wait Times",
                desc: "Streamlined appointment scheduling and management reduces administrative overhead.",
              },
              {
                title: "Data Continuity",
                desc: "Maintain a complete medical history across all your healthcare interactions and providers.",
              },
              {
                title: "User-Friendly Interface",
                desc: "Intuitive design makes it easy for patients and professionals to navigate and manage their workflows.",
              },
            ].map((benefit, i) => (
              <Card key={i} className="p-4 border-l-4 border-l-primary">
                <h3 className="font-semibold mb-1">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Technology Stack Section */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8">Technology Stack</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4 text-primary">Frontend</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Next.js with React</li>
                <li>• TypeScript for type safety</li>
                <li>• Tailwind CSS for responsive design</li>
                <li>• Modern UI components</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4 text-primary">Backend</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Next.js API Routes</li>
                <li>• RESTful architecture</li>
                <li>• Secure authentication</li>
                <li>• Data persistence layer</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4 text-primary">Security</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Encrypted data transmission</li>
                <li>• User authentication tokens</li>
                <li>• Role-based access control</li>
                <li>• Secure session management</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4 text-primary">Infrastructure</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Cloud-based deployment</li>
                <li>• Scalable architecture</li>
                <li>• Real-time data sync</li>
                <li>• Reliable backup systems</li>
              </ul>
            </Card>
          </div>
        </section>

        {/* System Users Section */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8">System Users</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Patients",
                features: [
                  "Schedule appointments",
                  "View medical records",
                  "Receive notifications",
                  "Manage profile",
                  "Track health history",
                ],
              },
              {
                title: "Healthcare Providers",
                features: [
                  "View patient records",
                  "Manage schedules",
                  "Update diagnoses",
                  "Prescribe treatments",
                  "Access analytics",
                ],
              },
              {
                title: "Administrators",
                features: [
                  "Manage users",
                  "View analytics",
                  "Generate reports",
                  "System configuration",
                  "Monitor operations",
                ],
              },
            ].map((user, i) => (
              <Card key={i} className="p-6">
                <h3 className="font-semibold mb-4 text-primary text-lg">{user.title}</h3>
                <ul className="space-y-2">
                  {user.features.map((feature, j) => (
                    <li key={j} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto mb-16">
          <div className="bg-primary text-primary-foreground rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="mb-8 text-lg opacity-90">
              Join our healthcare community and experience better health management today.
            </p>
            <Link href="/register">
              <Button size="lg" variant="secondary">
                Create Your Account
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; 2025 HealthCare Hub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
