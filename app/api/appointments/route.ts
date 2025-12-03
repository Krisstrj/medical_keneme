import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { v4 as uuidv4 } from "uuid"

export async function GET(request: NextRequest) {
  try {
    const patientId = request.nextUrl.searchParams.get("patientId")

    if (!patientId) {
      return NextResponse.json({ error: "Patient ID required" }, { status: 400 })
    }

    const appointments = await query(
      `SELECT a.*, d.user_id, u.first_name, u.last_name, doc.specialty
       FROM appointments a
       JOIN doctors doc ON a.doctor_id = doc.id
       JOIN users u ON doc.user_id = u.id
       WHERE a.patient_id = ?
       ORDER BY a.appointment_date DESC`,
      [patientId],
    )

    return NextResponse.json(appointments)
  } catch (error) {
    console.error("[v0] Get appointments error:", error)
    return NextResponse.json({ error: "Failed to fetch appointments" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { patientId, doctorId, appointmentDate, notes } = await request.json()

    if (!patientId || !doctorId || !appointmentDate) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const appointmentId = uuidv4()

    await query(
      "INSERT INTO appointments (id, patient_id, doctor_id, appointment_date, status, notes) VALUES (?, ?, ?, ?, ?, ?)",
      [appointmentId, patientId, doctorId, appointmentDate, "confirmed", notes || ""],
    )

    return NextResponse.json({
      message: "Appointment scheduled",
      appointmentId,
    })
  } catch (error) {
    console.error("[v0] Schedule appointment error:", error)
    return NextResponse.json({ error: "Failed to schedule appointment" }, { status: 500 })
  }
}
