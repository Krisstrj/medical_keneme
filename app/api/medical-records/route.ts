import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { v4 as uuidv4 } from "uuid"

export async function GET(request: NextRequest) {
  try {
    const patientId = request.nextUrl.searchParams.get("patientId")

    if (!patientId) {
      return NextResponse.json({ error: "Patient ID required" }, { status: 400 })
    }

    const records = await query(
      `SELECT mr.*, u.first_name, u.last_name
       FROM medical_records mr
       LEFT JOIN users u ON mr.doctor_id = u.id
       WHERE mr.patient_id = ?
       ORDER BY mr.record_date DESC`,
      [patientId],
    )

    return NextResponse.json(records)
  } catch (error) {
    console.error("[v0] Get medical records error:", error)
    return NextResponse.json({ error: "Failed to fetch medical records" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { patientId, recordType, title, description, doctorId } = await request.json()

    if (!patientId || !recordType || !title) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const recordId = uuidv4()

    await query(
      "INSERT INTO medical_records (id, patient_id, doctor_id, record_type, title, description, record_date) VALUES (?, ?, ?, ?, ?, ?, NOW())",
      [recordId, patientId, doctorId || null, recordType, title, description || ""],
    )

    return NextResponse.json({
      message: "Medical record created",
      recordId,
    })
  } catch (error) {
    console.error("[v0] Create medical record error:", error)
    return NextResponse.json({ error: "Failed to create medical record" }, { status: 500 })
  }
}
