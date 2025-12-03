import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const reportType = request.nextUrl.searchParams.get("type") || "monthly"

    // Mock report data - in production, generate from actual database
    const reports = {
      appointmentsBySpecialty: [
        { specialty: "Cardiology", count: 342 },
        { specialty: "Neurology", count: 285 },
        { specialty: "General Practice", count: 456 },
        { specialty: "Dermatology", count: 198 },
      ],
      revenueByMonth: [
        { month: "Jan", revenue: 24500 },
        { month: "Feb", revenue: 28300 },
        { month: "Mar", revenue: 31200 },
        { month: "Apr", revenue: 35400 },
        { month: "May", revenue: 38900 },
        { month: "Jun", revenue: 42100 },
      ],
      appointmentStatus: [
        { status: "Completed", count: 2856 },
        { status: "Cancelled", count: 456 },
        { status: "No-Show", count: 234 },
        { status: "Pending", count: 346 },
      ],
      patientSatisfaction: [
        { rating: "5 Stars", count: 1205 },
        { rating: "4 Stars", count: 680 },
        { rating: "3 Stars", count: 245 },
        { rating: "2 Stars", count: 85 },
        { rating: "1 Star", count: 32 },
      ],
    }

    return NextResponse.json(reports)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch reports" }, { status: 500 })
  }
}
