import { type NextRequest, NextResponse } from "next/server"

const patients = [
  {
    id: "pat-1",
    name: "John Doe",
    email: "john@example.com",
    phone: "+1-555-0201",
    joinDate: "2024-01-15",
    status: "active",
    lastVisit: "2025-01-10",
    totalVisits: 5,
  },
  {
    id: "pat-2",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+1-555-0202",
    joinDate: "2023-06-20",
    status: "active",
    lastVisit: "2025-01-08",
    totalVisits: 12,
  },
  {
    id: "pat-3",
    name: "Robert Johnson",
    email: "robert@example.com",
    phone: "+1-555-0203",
    joinDate: "2024-11-05",
    status: "inactive",
    lastVisit: "2024-12-20",
    totalVisits: 2,
  },
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(patients)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch patients" }, { status: 500 })
  }
}
