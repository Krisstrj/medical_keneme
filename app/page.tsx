"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Clock, Heart, Zap } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-primary">HealthCare Hub</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#features" className="text-foreground hover:text-primary transition">
              Features
            </a>
            <a href="/about" className="text-foreground hover:text-primary transition">
              About
            </a>
          </nav>
          <div className="flex gap-3">
            <Link href="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">
            Healthcare Made <span className="text-primary">Simple</span> & Secure
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-balance">
            Manage appointments, access medical records, and stay connected with healthcare providers—all in one secure
            platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto">
                Start Free Trial <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold mb-4 text-center">Powerful Features</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Everything you need to manage your healthcare journey
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Clock className="w-6 h-6" />,
              title: "Smart Scheduling",
              desc: "Book, reschedule, or cancel appointments 24/7",
            },
            {
              icon: <Shield className="w-6 h-6" />,
              title: "Secure Records",
              desc: "Your medical history safe and accessible",
            },
            {
              icon: <Heart className="w-6 h-6" />,
              title: "Health Reminders",
              desc: "Never miss appointments or medications",
            },
            {
              icon: <Zap className="w-6 h-6" />,
              title: "Real-Time Updates",
              desc: "Get instant notifications about your health",
            },
          ].map((feature, i) => (
            <div key={i} className="bg-card rounded-lg border border-border p-6 hover:shadow-lg transition">
              <div className="text-primary mb-4">{feature.icon}</div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 bg-primary text-primary-foreground rounded-2xl">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Healthcare?</h2>
          <p className="mb-8 text-lg opacity-90">Join thousands of patients managing their health with confidence</p>
          <Link href="/register">
            <Button size="lg" variant="secondary">
              Sign Up Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; 2025 HealthCare Hub. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
