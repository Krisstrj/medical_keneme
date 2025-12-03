import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const totalPatients = await query("SELECT COUNT(*) as count FROM users WHERE user_type = 'patient'")

    const totalAppointments = await query("SELECT COUNT(*) as count FROM appointments")

    const appointmentsThisMonth = await query(
      "SELECT COUNT(*) as count FROM appointments WHERE MONTH(appointment_date) = MONTH(NOW()) AND YEAR(appointment_date) = YEAR(NOW())",
    )

    const appointmentsFulfilled = await query(
      "SELECT COUNT(*) as count FROM appointments WHERE status = 'completed' AND MONTH(appointment_date) = MONTH(NOW())",
    )

    const newPatientsThisMonth = await query(
      "SELECT COUNT(*) as count FROM users WHERE user_type = 'patient' AND MONTH(created_at) = MONTH(NOW())",
    )

    const stats = {
      totalPatients: Array.isArray(totalPatients) ? totalPatients[0]?.count : 0,
      totalAppointments: Array.isArray(totalAppointments) ? totalAppointments[0]?.count : 0,
      appointmentsThisMonth: Array.isArray(appointmentsThisMonth) ? appointmentsThisMonth[0]?.count : 0,
      appointmentsFulfilled: Array.isArray(appointmentsFulfilled) ? appointmentsFulfilled[0]?.count : 0,
      newPatientsThisMonth: Array.isArray(newPatientsThisMonth) ? newPatientsThisMonth[0]?.count : 0,
      averageRating: 4.7,
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error("[v0] Get stats error:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
