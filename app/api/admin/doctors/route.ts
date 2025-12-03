import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const doctors = await query(
      `SELECT d.*, u.first_name, u.last_name, u.email, u.phone,
              COUNT(DISTINCT a.id) as appointments_this_month,
              COUNT(DISTINCT a.patient_id) as patients_managed
       FROM doctors d
       JOIN users u ON d.user_id = u.id
       LEFT JOIN appointments a ON d.id = a.doctor_id AND MONTH(a.appointment_date) = MONTH(NOW())
       GROUP BY d.id
       ORDER BY u.first_name`,
    )

    return NextResponse.json(doctors)
  } catch (error) {
    console.error("[v0] Get doctors error:", error)
    return NextResponse.json({ error: "Failed to fetch doctors" }, { status: 500 })
  }
}
